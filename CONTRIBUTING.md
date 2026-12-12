# Đóng góp vào FABi CMS Design System

Quy trình cho người thêm component, sửa tài liệu, phát hành gói `@fabi/ui` và nâng cấp các gói phụ thuộc. Quy tắc code chi tiết nằm trong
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
   - `npm run check:names` và `npm test`.
   - Xem trên trình duyệt ở 375 / 768 / 1366px, Light và Dark.
6. **Mở PR vào `main`.** CI chạy `check:names`, build gói, chạy test a11y Light + Dark và build Storybook. Merge xong, GitHub Pages tự cập
   nhật.

## Thêm một trang tài liệu viết tay

- File `src/<Tên>.mdx`, có cả hai khối `<Vi>` và `<En>` (bản tiếng Anh không có chữ Việt).
- Tên tiếng Việt trên sidebar: `.storybook/labels.ts`. Thứ tự: `storySort` trong `.storybook/preview.tsx`.
- Repo là của riêng FABi: không nêu tên thư viện nền hay công ty làm ra nó ở bất cứ đâu (trang docs, code ví dụ, chú
  thích, README), `npm run check:names` chặn điều đó. Chỉ `NOTICE.md` (giấy phép MIT bắt buộc) và tên gói trong dấu nháy
  ở code / JSON được phép.

## Sửa tài liệu một component

Trang của mỗi component đã cố định trong repo và được sửa tay, không sinh lại:

- Nội dung trang (cả hai ngôn ngữ): `src/components/<tên>/<Tên>.stories.tsx`. Ví dụ: `src/components/<tên>/demo/*.tsx`,
  hiện nguyên văn trong khung code, nên import từ `@fabi/ui` và dùng class `fabi-`.
- Mô tả token: `src/docs-kit/locales/token-docs.json` (`vi` cho mọi token, `en` chỉ khi khác mô tả gốc của gói).
- Nhãn và thông báo của các widget (bảng token, bảng màu, tìm icon…): `src/docs-kit/locales/vi-ui.json`.

## Phát hành phiên bản

- Đánh số theo semver: **minor** khi thêm component hay tùy chọn, **patch** khi sửa lỗi, **major** khi có thể làm hỏng
  code đang dùng.
- Trong PR: đổi mục **Unreleased** trong `packages/fabi-ui/CHANGELOG.md` thành số phiên bản và ngày, tăng `version`
  trong `packages/fabi-ui/package.json` và `package-lock.json` cạnh nó, sửa số phiên bản trong lệnh `.tgz` của
  `packages/fabi-ui/README.md`.
- Merge PR vào `main`, rồi tạo **GitHub Release** từ `main` với tag `ui-v<phiên bản>` (ví dụ `ui-v0.4.0`). Workflow
  `.github/workflows/publish-ui.yml` build gói và đăng lên GitHub Packages. Tag không khớp số phiên bản thì workflow
  dừng và báo lỗi. Một số phiên bản chỉ đăng được một lần.
- Gói được đăng dưới tên `@<chủ repo>/fabi-ui`, vì GitHub Packages bắt tên gói theo chủ repo (tên `fabi` trên GitHub
  thuộc một tài khoản khác). Ứng dụng cài bằng alias `npm install @fabi/ui@npm:@manhduc310520/fabi-ui` nên import vẫn
  là `@fabi/ui`. Nếu repo chuyển sang một tổ chức GitHub, gói sẽ đăng dưới tên tổ chức đó: đổi tên trong `.npmrc` và
  lệnh cài ở `src/GettingStarted.mdx`, `packages/fabi-ui/README.md` và `src/components/icon/Icon.stories.tsx` (trang Icon).
- Không hướng dẫn `npm install @fabi/ui` trần: lệnh đó hỏi npm công khai, nơi tên này không phải của FABi.

## Nâng cấp các gói phụ thuộc

`@fabi/ui` ghim đúng phiên bản mọi gói trong `dependencies` của `packages/fabi-ui/package.json`; `package-lock.json` ở
gốc repo giữ cùng các phiên bản đó. Nâng cấp theo đợt, không lẻ tẻ:

1. Đổi phiên bản ở cả `packages/fabi-ui/package.json` và `package.json` gốc, cài lại (`npm install --legacy-peer-deps`
   ở gốc, `npm install` trong `packages/fabi-ui`).
2. Build gói. `gen-stubs.mjs` báo lỗi nếu một đường dẫn trong `ES_PATHS` hay một icon trong
   `scripts/left-out-icons.json` không còn.
3. Chạy đủ phần **Kiểm tra** ở trên, rồi xem lại trang docs của các component có thay đổi: tài liệu đã cố định, nên
   prop, token hay ví dụ mới phải thêm tay (mô tả token ở `src/docs-kit/locales/token-docs.json`).
4. Xem lại các bản vá a11y (`packages/fabi-ui/src/a11yFixes.ts`, `styles.css`): bỏ bản vá nào không còn cần.
5. Ghi vào `CHANGELOG.md`; nếu API đổi, ghi rõ code nào phải sửa.
