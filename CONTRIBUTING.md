# Đóng góp vào FABi CMS Design System

Quy trình cho người thêm component, phát hành gói `@fabi/ui` và nâng cấp thư viện gốc. Quy tắc code chi tiết nằm trong
`CLAUDE.md`; quy tắc thiết kế nằm ở trang **Nguyên tắc thiết kế** (`src/DesignPrinciples.mdx`).

## Thêm hoặc sửa một component FABi

1. **Đề xuất.** Ghi rõ màn hình nào cần và vì sao không ghép được từ component có sẵn. Designer duyệt thiết kế trước
   khi code: đủ trạng thái default / hover / active / focus / disabled, cả Light và Dark.
2. **Code** trong `packages/fabi-ui/src/<Tên>.tsx`, rồi thêm dòng export vào `packages/fabi-ui/src/index.ts` (file này
   chỉ được re-export). Màu, cỡ, khoảng cách lấy từ token (`theme.useToken()`) hoặc biến `--fabi-*`, không dán hex.
3. **Story và tài liệu:** story trong `src/fabi/<Tên>.stories.tsx`, mô tả props trong `packages/fabi-ui/README.md`,
   một dòng trong `packages/fabi-ui/CHANGELOG.md` mục **Unreleased**.
4. **Build gói:** `cd packages/fabi-ui && npm run build` (Storybook đọc một số đường dẫn từ `dist`).
5. **Kiểm tra** trước khi mở PR:
   - `npm run test:a11y -- all` và `npm run test:a11y -- all dark`: cả 5 brand, Light và Dark, phải đạt.
   - `npm run check:brand` và `npm run i18n:check`.
   - Xem trên trình duyệt ở 375 / 768 / 1366px, Light và Dark.
6. **Mở PR vào `main`.** CI build gói, chạy test a11y Light + Dark và build Storybook. Merge xong, GitHub Pages tự cập
   nhật.

## Thêm một trang tài liệu viết tay

- File `src/<Tên>.mdx`, có cả hai khối `<Vi>` và `<En>` (bản tiếng Anh không có chữ Việt).
- Tên tiếng Việt trên sidebar: `.storybook/labels.ts`. Thứ tự: `storySort` trong `.storybook/preview.tsx`.
- Thêm file vào danh sách `MDX_PAGES` của `scripts/check-brand.mjs`.
- Chỉ trang **Chuyển code cũ** (`src/Migration.mdx`) được nêu tên các gói của thư viện gốc.

## Phát hành phiên bản

- Đánh số theo semver: **minor** khi thêm component hay tùy chọn, **patch** khi sửa lỗi, **major** khi có thể làm hỏng
  code đang dùng.
- Đổi mục **Unreleased** trong `CHANGELOG.md` thành số phiên bản và ngày, tăng `version` trong
  `packages/fabi-ui/package.json`, rồi `cd packages/fabi-ui && npm pack` để có `fabi-ui-<phiên bản>.tgz`.
- Cập nhật tên file `.tgz` trong mục **Cài đặt** của `src/GettingStarted.mdx` và trong `packages/fabi-ui/README.md`.
  Khi gói lên registry nội bộ, đổi các chỗ đó sang `npm install @fabi/ui`.

## Nâng cấp thư viện gốc (antd)

`@fabi/ui` ghim đúng một phiên bản antd (`"antd": "6.6.5"` trong `packages/fabi-ui/package.json`). Ở gốc repo,
`package.json` khai `^6.6.5` nhưng `package-lock.json` giữ đúng 6.6.5. Nâng cấp theo đợt, không lẻ tẻ:

1. Tải mã nguồn antd đúng tag mới vào `../antd-src/ant-design-<phiên bản>/` và đổi hằng `ANTD` trong
   `scripts/convert.mjs`.
2. Đổi phiên bản antd ở cả `packages/fabi-ui/package.json` và `package.json` gốc, cài lại
   (`npm install --legacy-peer-deps` ở gốc, `npm install` trong `packages/fabi-ui`).
3. Sinh lại tài liệu: `npm run convert` và `npm run convert:pages`, rồi đọc diff.
4. Build gói và chạy đủ phần **Kiểm tra** ở trên.
5. Đối chiếu ba nơi giữ bảng đổi import: `ES_PATHS` trong `packages/fabi-ui/scripts/gen-stubs.mjs`, bảng trong
   `src/Migration.mdx` và `packages/fabi-ui/README.md`, và `PACKAGES` trong `packages/fabi-ui/bin/fabi-migrate.mjs`.
6. Ghi vào `CHANGELOG.md`; nếu antd đổi API, ghi rõ code nào phải sửa.
