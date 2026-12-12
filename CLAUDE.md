# FABi CMS Design System: Storybook + `@fabi/ui`

Bộ não của dự án: đọc file này trước, rồi chỉ mở file chi tiết ở bảng "Làm việc gì thì đọc gì" khi cần.
Repo PUBLIC (`main` → GitHub Pages). Không đưa key / tên file / link thiết kế, token hay thông tin cá nhân vào repo.

## Dự án

- Storybook 10 (port 6007, `npm run storybook`) + gói `@fabi/ui` (`packages/fabi-ui`): các component,
  `FabiProvider` (5 brand × Light / Dark, compact, tiền tố class `fabi`, biến CSS `--fabi-*`, bản vá a11y), component
  riêng (StatisticCard, SearchModal, PageHeader, FilterBar), hàm định dạng vi-VN, `@fabi/ui/fabi-icons`.
- Push lên `main` chạy `.github/workflows/storybook.yml`: `check:names`, build gói, test a11y nghiêm Light + Dark, build Storybook, deploy.
- GitHub Release tag `ui-v<phiên bản>` chạy `.github/workflows/publish-ui.yml`: đăng gói lên GitHub Packages tên
  `@<chủ repo>/fabi-ui`; app cài bằng alias `npm install @fabi/ui@npm:@manhduc310520/fabi-ui` (import vẫn `@fabi/ui`).
  Không viết `npm install @fabi/ui` trần trong docs. Quy trình phát hành: `CONTRIBUTING.md`.
- `WORKLOG.md` (không commit): việc đang mở. Nhật ký cũ: `WORKLOG-archive.md`.

## Làm việc gì thì đọc gì

| Việc | Đọc |
| --- | --- |
| Trang docs component (71 trang, sửa tay) | `src/components/<tên>/<Tên>.stories.tsx`, `demo/*.tsx` |
| Trang Design Tokens | `src/design-tokens/<slug>/<Tên>Page.tsx` |
| Widget docs (bảng token, bảng màu, tìm icon) và chữ của chúng | `src/docs-kit/**`, `src/docs-kit/locales/*.json` |
| Theme, màu brand, Dark | `packages/fabi-ui/src/theme.ts` |
| Component FABi | `packages/fabi-ui/src/*.tsx`, `src/fabi/*.stories.tsx`, `packages/fabi-ui/README.md`, `CHANGELOG.md` |
| Giao diện docs (khung ví dụ, bảng, mục lục) | `.storybook/docs.css`, `.storybook/DemoBox.tsx`, `.storybook/FabiDocsPage.tsx` |
| Khung Storybook (sidebar, toolbar, Dark) | `.storybook/manager.ts`, `manager-head.html`, `labels.ts` (cần khởi động lại server) |
| Trang mẫu (Dashboard, danh sách, form…) | `src/template/Overview.mdx`, `src/template/**` |
| Hướng dẫn cho dev | `src/GettingStarted.mdx` |

## Quy tắc code

- **Tài liệu đã cố định, sửa tay** (user 2026-12-12: "đóng băng docs"): không còn bộ sinh trang. Trang component có
  cả hai ngôn ngữ dạng `{vi ? "…" : "…"}`: sửa cả hai bản. Ví dụ (`demo/*.tsx`) hiện nguyên văn trong khung code.
- Sau khi sửa `packages/fabi-ui`: `npm run build` trong thư mục đó (Storybook đọc một số đường dẫn từ `dist`).
- `packages/fabi-ui/src/index.ts` chỉ được re-export (Rolldown strictExecutionOrder).
- Không có chữ Trung ở đâu cả; docs EN không có chữ Việt; mẫu trang (template) bằng tiếng Việt.
- Docs: giữ văn phong hiện có; không lịch sử phiên bản, không mục deprecated.
- **Design system là của riêng FABi** (user 2026-12-11, 2026-12-12): tên thư viện nền, công ty làm ra nó và công cụ
  docs của họ không xuất hiện ở đâu trong repo: trang docs, code ví dụ, chú thích, README, CHANGELOG, script. Không trang
  hay lệnh chuyển code từ thư viện khác. Chỉ được phép: `NOTICE.md` (giấy phép MIT bắt buộc), tên gói trong dấu nháy ở
  code / JSON (import, dependencies), `packages/fabi-ui/scripts/left-out-icons.json`. `npm run check:names` chạy trong CI.
  Chú thích nói "the components", "built-in", "the default algorithm"… thay cho tên.
- npm cần `--legacy-peer-deps`. Giữ kiểu xuống dòng của từng file (vài file CRLF): xem `git diff --stat` trước khi commit.

## Bẫy thường gặp

- Trang component để chữ theo cặp `{vi ? "…" : "…"}`; khối có code là mảng `[vi ? …, code, …].join('')`: sửa hay
  quét chữ phải khớp cả hai dạng.
- `Grid.useBreakpoint()` rỗng ở lần render đầu: đọc `matchMedia` trong `useState` (xem `useIsPhone`).
- Biến `--fabi-*` chỉ có trên gốc component; trên trang docs có nhờ lớp `fabi-docs-vars` (preview.tsx).
- Mục lục docs (tocbot) tính vị trí tiêu đề theo `offsetTop`: không đặt tiêu đề trong khối có `position`.
- Sửa `manager.ts` / `manager-head.html` / `main.ts` phải khởi động lại Storybook. Nút "Run tests" ở sidebar có thể làm
  server dừng: chạy test bằng lệnh.
- `npx storybook add` viết lại kiểu xuống dòng của `main.ts` / `package.json`. Vite báo 404 file trong thư mục bắt đầu
  bằng dấu chấm khi tsconfig con `extends` một file không có. Tên export của story không được trùng tên import.
  markdown-to-jsx tự biến URL trần thành link (xoá URL, đừng chỉ bỏ link).
- Gói CJS default-export cần shim (`src/shims/*`, alias trong `main.ts`). MDX: `<Từ>` trong văn bản bị hiểu là thẻ JSX
  và làm hỏng cả index.

## Kiểm tra trước khi báo xong

- `VITE_A11Y_STRICT=1 VITE_MODE=light npx vitest run --project storybook` và `VITE_MODE=dark` (toàn bộ ~900 story).
  Thêm `VITE_LOCALE=vi` để chạy bản tiếng Việt; thêm đường dẫn để chạy một phần. Test Gallery của FABi Icons có thể
  quá giờ khi máy bận: chạy lại riêng trước khi kết luận lỗi.
- `npm run check:names`.
- Xem trên trình duyệt ở 375 / 768 / 1366, Light và Dark.

## Quy tắc design

Trang docs `src/DesignPrinciples.mdx` (Nguyên tắc thiết kế) viết lại các quy tắc này cho dev và designer: sửa ở đây
thì sửa cả trang đó.

Áp dụng cho code (token qua `theme.useToken()` / biến `--fabi-*`) và cho thiết kế. Đặt tên token: xem trang
Design Tokens. Tie-breaker khi phân vân: chọn phương án tạo trạng thái rõ ràng, dễ đọc hơn (Natural, Certain,
Meaningful, Growing).

**Màu**
- Màu chính (accent) chỉ cho hành động quan trọng nhất, link, focus, mục đang chọn. Mỗi màn hình chỉ một nút primary.
- Màu ngữ nghĩa success / warning / danger / info cho trạng thái. Màu palette (blue, purple, cyan…) chỉ cho tag,
  avatar, chart, phân loại, không cho nút / UI chính.
- 3 lớp nền: trang (Layout) → card / bảng / form (Container) → modal / dropdown / popover (Elevated, phân biệt bằng shadow).
- Tương phản Light và Dark: chữ ≥ 4.5:1; viền control, icon trạng thái, vòng focus ≥ 3:1. Placeholder dùng màu disabled.
- Vùng tối cố định (menu tối, trình xem ảnh, nút trên header): bật chế độ Dark cho cả vùng, không tự chế màu tối.
- Không tự chế màu ngoài palette, không dán hex.

**Chữ**
- Cỡ gốc 14px. Chỉ 2 độ đậm: 400 (body, control, menu, tab) và 600 (heading, header bảng, tiêu đề). Ngoại lệ có chủ
  ý: tiêu đề Card / StatisticCard 500 (`FONT_WEIGHT_MEDIUM`), hỏi trước khi đổi.
- Trạng thái active / selected thể hiện bằng màu, nền, nét (viền, gạch chân, tick), không bằng độ đậm.
- Giao diện sản phẩm tiếng Việt; ngày `dd/MM/yyyy`, số và tiền vi-VN (`12.000 ₫`): dùng `formatMoney`, `formatDate`…

**Khoảng cách, kích thước, bo góc**
- Lưới 4px (4 / 8 / 12 / 16 / 20 / 24 / 32). Control cao 32px (compact 28). Không số lẻ (11, 13px).
- Bo góc: control 6px; card, modal, drawer, popover, dropdown, bảng 8px; tag, tooltip, ô lịch 4px; avatar, badge,
  dot tròn hẳn. Không trộn nhiều bán kính trên các phần tử kề nhau.
- Flat-first: phân cấp bằng viền và tương phản; shadow chỉ cho bề mặt thật sự nổi (modal, dropdown, popover, drawer,
  thông báo). Card bấm được: bóng nhẹ `boxShadowTertiary` khi rê chuột.

**Khung ứng dụng và trang** (từ 2026-10-21, theo app tham chiếu)
- Khung tối (màu tối có sẵn của theme) giữ menu bên: logo, ô tìm kiếm, menu, nhóm "Mở rộng", tài khoản và thông báo ở
  cuối. Trang nằm trong tấm bo 16px, cách khung 4px, cuộn bên trong tấm; thanh cuộn nổi 6px, chỉ hiện khi cần; dải mờ ở
  đáy khi còn nội dung. Điện thoại: header tối + menu Drawer.
- Breadcrumb: mục cha có icon của nhóm (16px) và là link quay lại; không "Trang chủ", không nút back / "Trở lại".
- Độ rộng nội dung: danh sách, bảng, Dashboard hết chiều ngang; trang tạo / sửa / chi tiết tối đa 1200px, căn giữa.
- Trang chi tiết dùng lại màn tạo, thông tin điền sẵn.
- Menu / popup mở từ khung tối theo chế độ của trang (sáng ở Light), không theo màu khung.

**Component**
- Dùng lại component có sẵn và đúng các trạng thái (default / hover / active / focus / disabled). Thiếu component:
  ghép từ cái có sẵn; buộc phải tạo mới thì hỏi trước, rồi thêm vào `@fabi/ui` đúng chuẩn.
- Button primary 32px bo 6px, không xếp 2 primary cạnh nhau. Button default nền trong suốt, viền control; nút đang mở
  menu giữ màu accent.
- Input / Select / Picker 32px, viền 1px, focus viền accent + glow; nhãn field màu heading, dấu `*` sau chữ.
- Card bo 8px, padding 16px. Modal: shadow, mask 45%, padding 20 × 24px.
- Menu item đang chọn: nền nhạt accent + chữ accent. Tab active: chữ accent + gạch chân 2px, không nền.
- Table header nền riêng, chữ 14px / 600, không kẻ sọc ngựa vằn.
- Tag bo 4px, chữ 12px, nền nhạt; không dùng tag cho trạng thái quan trọng (dùng Alert / Badge). Tooltip nền tối chữ trắng.
- Rỗng / đang tải: Empty, Skeleton, Spin có sẵn, không tự vẽ. Trạng thái rỗng trong trang mẫu kéo card tới đáy màn hình
  (`src/template/shell/FillHeight.tsx`).
