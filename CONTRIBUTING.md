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
   - `npm run check:no-ant`, `npm run check:brand` và `npm run i18n:check`.
   - Xem trên trình duyệt ở 375 / 768 / 1366px, Light và Dark.
6. **Mở PR vào `main`.** CI build gói, chạy test a11y Light + Dark và build Storybook. Merge xong, GitHub Pages tự cập
   nhật.

## Thêm một trang tài liệu viết tay

- File `src/<Tên>.mdx`, có cả hai khối `<Vi>` và `<En>` (bản tiếng Anh không có chữ Việt).
- Tên tiếng Việt trên sidebar: `.storybook/labels.ts`. Thứ tự: `storySort` trong `.storybook/preview.tsx`.
- Thêm file vào danh sách `MDX_PAGES` của `scripts/check-brand.mjs`.
- Trang docs là của riêng FABi: không nêu tên Ant ở đâu cả, kể cả trong code ví dụ (`npm run check:no-ant`).

## Phát hành phiên bản

- Đánh số theo semver: **minor** khi thêm component hay tùy chọn, **patch** khi sửa lỗi, **major** khi có thể làm hỏng
  code đang dùng.
- Trong PR: đổi mục **Unreleased** trong `packages/fabi-ui/CHANGELOG.md` thành số phiên bản và ngày, tăng `version`
  trong `packages/fabi-ui/package.json` và `package-lock.json` cạnh nó, sửa số phiên bản trong lệnh `.tgz` của
  `packages/fabi-ui/README.md`.
- Merge PR vào `main`, rồi tạo **GitHub Release** từ `main` với tag `ui-v<phiên bản>` (ví dụ `ui-v0.3.0`). Workflow
  `.github/workflows/publish-ui.yml` build gói và đăng lên GitHub Packages. Tag không khớp số phiên bản thì workflow
  dừng và báo lỗi. Một số phiên bản chỉ đăng được một lần.
- Gói được đăng dưới tên `@<chủ repo>/fabi-ui`, vì GitHub Packages bắt tên gói theo chủ repo (tên `fabi` trên GitHub
  thuộc một tài khoản khác). Ứng dụng cài bằng alias `npm install @fabi/ui@npm:@manhduc310520/fabi-ui` nên import vẫn
  là `@fabi/ui`. Nếu repo chuyển sang một tổ chức GitHub, gói sẽ đăng dưới tên tổ chức đó: đổi tên trong `.npmrc` và
  lệnh cài ở `src/GettingStarted.mdx`, `packages/fabi-ui/README.md` và hằng `INSTALL` trong `scripts/fabi-names.mjs`
  (trang Icon).
- Không hướng dẫn `npm install @fabi/ui` trần: lệnh đó hỏi npm công khai, nơi tên này không phải của FABi.

## Nâng cấp thư viện gốc (antd)

`@fabi/ui` ghim đúng một phiên bản antd (`"antd": "6.6.5"` trong `packages/fabi-ui/package.json`). Ở gốc repo,
`package.json` khai `^6.6.5` nhưng `package-lock.json` giữ đúng 6.6.5. Nâng cấp theo đợt, không lẻ tẻ:

1. Tải mã nguồn antd đúng tag mới vào `../antd-src/ant-design-<phiên bản>/` và đổi hằng `ANTD` trong
   `scripts/convert.mjs`.
2. Đổi phiên bản antd ở cả `packages/fabi-ui/package.json` và `package.json` gốc, cài lại
   (`npm install --legacy-peer-deps` ở gốc, `npm install` trong `packages/fabi-ui`).
3. Sinh lại tài liệu: `npm run convert` và `npm run convert:pages`, rồi đọc diff.
4. Build gói và chạy đủ phần **Kiểm tra** ở trên.
5. Đối chiếu các nơi giữ bảng đổi import: `ES_PATHS` trong `packages/fabi-ui/scripts/gen-stubs.mjs`, bảng trong
   `packages/fabi-ui/README.md` và `PACKAGES` trong `packages/fabi-ui/bin/fabi-migrate.mjs`.
6. Ghi vào `CHANGELOG.md`; nếu antd đổi API, ghi rõ code nào phải sửa.
