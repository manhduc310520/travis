// Docs page and examples: notification. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/hooks"
import Demo0Source from "./demo/hooks.tsx?raw"
import Demo1 from "./demo/duration"
import Demo1Source from "./demo/duration.tsx?raw"
import Demo2 from "./demo/with-icon"
import Demo2Source from "./demo/with-icon.tsx?raw"
import Demo3 from "./demo/with-btn"
import Demo3Source from "./demo/with-btn.tsx?raw"
import Demo4 from "./demo/custom-icon"
import Demo4Source from "./demo/custom-icon.tsx?raw"
import Demo5 from "./demo/placement"
import Demo5Source from "./demo/placement.tsx?raw"
import Demo6 from "./demo/update"
import Demo6Source from "./demo/update.tsx?raw"
import Demo7 from "./demo/stack"
import Demo7Source from "./demo/stack.tsx?raw"
import Demo8 from "./demo/show-with-progress"
import Demo8Source from "./demo/show-with-progress.tsx?raw"
import Demo9 from "./demo/progress-color"
import Demo9Source from "./demo/progress-color.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị thông báo toàn cục." : "Prompt notification message globally."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nHiển thị thông báo ở một trong bốn góc của viewport. Thường dùng trong các trường hợp sau:\n\n- Thông báo có nội dung phức tạp.\n- Thông báo phản hồi theo tương tác của người dùng, hoặc hiển thị chi tiết về các bước tiếp theo mà người dùng có thể phải thực hiện.\n- Thông báo được ứng dụng chủ động đẩy tới.\n\n## Ví dụ" : "## When To Use\n\nTo display a notification message at any of the four corners of the viewport. Typically it can be used in the following cases:\n\n- A notification with complex content.\n- A notification providing a feedback based on the user interaction. Or it may show some details about upcoming steps the user may have to follow.\n- A notification that is pushed by the application.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="notification-demo-hooks" title="Hooks usage (recommended)" of={HooksUsageRecommended} code={Demo0Source}>
        <DocMarkdown>{vi ? "Dùng `notification.useNotification` để lấy `contextHolder`, giúp truy cập được context. Lưu ý: chúng tôi khuyên dùng cách đăng ký ở cấp cao nhất thay cho phương thức tĩnh `notification`, vì phương thức tĩnh không dùng được context, và dữ liệu của ConfigProvider sẽ không có tác dụng." : "Use `notification.useNotification` to get `contextHolder` with context accessible issue. Please note that, we recommend to use top level registration instead of `notification` static method, because static method cannot consume context, and ConfigProvider data will not work."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-duration" title="Duration after which the notification box is closed" of={DurationAfterWhichTheNotificationBoxIsClosed} code={Demo1Source}>
        <DocMarkdown>{vi ? "`Duration` dùng để chỉ định thời gian thông báo được giữ mở. Khi hết thời gian, thông báo sẽ tự đóng. Nếu không chỉ định, giá trị mặc định là 4.5 giây. Nếu đặt giá trị là 0, hộp thông báo sẽ không bao giờ tự đóng." : "`Duration` can be used to specify how long the notification stays open. After the duration time elapses, the notification closes automatically. If not specified, default value is 4.5 seconds. If you set the value to 0, the notification box will never close automatically."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-with-icon" title="Notification with icon" of={NotificationWithIcon} code={Demo2Source}>
        <DocMarkdown>{vi ? "Hộp thông báo có icon ở bên trái." : "A notification box with a icon at the left side."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-with-btn" title="Custom close button" of={CustomCloseButton} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tuỳ biến style hoặc font của nút đóng." : "To customize the style or font of the close button."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-custom-icon" title="Customized Icon" of={CustomizedIcon} code={Demo4Source}>
        <DocMarkdown>{vi ? "Icon có thể được tuỳ biến thành bất kỳ react node nào." : "The icon can be customized to any react node."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-placement" title="Placement" of={Placement} code={Demo5Source}>
        <DocMarkdown>{vi ? "Hộp thông báo có thể xuất hiện ở `top` `bottom` `topLeft` `topRight` `bottomLeft` hoặc `bottomRight` của viewport thông qua `placement`." : "A notification box can appear from the `top` `bottom` `topLeft` `topRight` `bottomLeft` or `bottomRight` of the viewport via `placement`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-update" title="Update Message Content" of={UpdateMessageContent} code={Demo6Source}>
        <DocMarkdown>{vi ? "Cập nhật nội dung bằng key duy nhất." : "Update content with unique key."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-stack" title="Stack" of={Stack} code={Demo7Source}>
        <DocMarkdown>{vi ? "Cấu hình xếp chồng, bật mặc định. Các thông báo sẽ được xếp chồng khi số lượng vượt quá `threshold`. Tối đa 3 thông báo được hiển thị trong chồng đã thu gọn." : "Stack configuration, enabled by default. Notifications will be stacked when the amount is over `threshold`. Up to 3 notifications are shown in the collapsed stack."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-show-with-progress" title="Show with progress" of={ShowWithProgress} code={Demo8Source}>
        <DocMarkdown>{vi ? "Hiển thị thanh tiến trình cho thông báo tự đóng." : "Show progress bar for auto-closing notification."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-progress-color" title="Customize progress bar color" of={CustomizeProgressBarColor} code={Demo9Source}>
        <DocMarkdown>{vi ? "Tuỳ biến màu thanh tiến trình bằng cách cấu hình component token." : "Customize the progress bar color by configuring the component token."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="notification-demo-style-class" title="Custom semantic styles" of={CustomSemanticStyles} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Notification bằng `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Notification with `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n- `notification.success(config)`\n- `notification.error(config)`\n- `notification.info(config)`\n- `notification.warning(config)`\n- `notification.open(config)`\n- `notification.destroy(key?: String)`\n\nCác thuộc tính của config như sau:\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| actions | Nhóm nút tuỳ biến | ReactNode | - | × |\n| className | CSS class tuỳ biến | string | - | ✓ |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closable | Có hiển thị nút đóng hay không | boolean \\| [ClosableType](#closabletype) | true | × |\n| closeIcon | Icon đóng tuỳ biến | ReactNode | true | ✓ |\n| description | Nội dung của hộp thông báo (bắt buộc) | ReactNode | - | × |\n| duration | Thời gian (giây) trước khi Notification đóng. Khi đặt là `0` hoặc `false`, thông báo sẽ không bao giờ tự đóng | number \\| false | 4.5 | × |\n| showProgress | Hiển thị thanh tiến trình cho thông báo tự đóng | boolean |  | × |\n| pauseOnHover | Có giữ bộ đếm thời gian chạy khi rê chuột vào hay không | boolean | true | × |\n| icon | Icon tuỳ biến | ReactNode | - | × |\n| key | Định danh duy nhất của Notification | string | - | × |\n| title | Tiêu đề của hộp thông báo | ReactNode | - | × |\n| placement | Vị trí của Notification, có thể là một trong `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | string | `topRight` | × |\n| role | Ngữ nghĩa của nội dung thông báo mà trình đọc màn hình nhận diện. Giá trị mặc định là `alert`. Khi đặt là giá trị mặc định, trình đọc màn hình sẽ ngắt ngay nội dung đang đọc và ưu tiên đọc nội dung thông báo. | `alert \\| status` | `alert` | × |\n| style | Style inline tuỳ biến | [CSSProperties](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/e434515761b36830c3e58a970abf5186f005adac/types/react/index.d.ts#L794) | - | ✓ |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onClick | Chỉ định hàm sẽ được gọi khi bấm vào thông báo | function | - | × |\n| onClose | Được kích hoạt khi thông báo đóng | function | - | × |\n| props | Một object có thể chứa các prop `data-*`, `aria-*` hoặc `role`, được đặt lên `div` của thông báo. Hiện tại trong TypeScript chỉ cho phép `data-testid` thay vì `data-*`. Xem https://github.com/microsoft/TypeScript/issues/28960. | Object | - | × |\n\n- `notification.useNotification(config)`\n\nCác thuộc tính của config như sau:\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| bottom | Khoảng cách từ cạnh dưới của viewport, khi `placement` là `bottom` `bottomRight` hoặc `bottomLeft` (đơn vị: pixel) | number | 24 | × |\n| closeIcon | Icon đóng tuỳ biến | ReactNode | true | ✓ |\n| getContainer | Trả về node để mount Notification | () => HTMLNode | () => document.body | × |\n| placement | Vị trí của Notification, có thể là một trong `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | string | `topRight` | × |\n| showProgress | Hiển thị thanh tiến trình cho thông báo tự đóng | boolean |  | × |\n| pauseOnHover | Có giữ bộ đếm thời gian chạy khi rê chuột vào hay không | boolean | true | × |\n| rtl | Có bật chế độ RTL hay không | boolean | false | × |\n| stack | Các thông báo sẽ được xếp chồng khi số lượng vượt quá ngưỡng | boolean \\| `{ threshold: number }` | `{ threshold: 3 }` | × |\n| top | Khoảng cách từ cạnh trên của viewport, khi `placement` là `top` `topRight` hoặc `topLeft` (đơn vị: pixel) | number | 24 | × |\n| maxCount | Số Notification tối đa được hiển thị, bỏ cái cũ nhất nếu vượt giới hạn | number | - | × |\n\n`notification` cũng cung cấp phương thức `config()` toàn cục để chỉ định các tuỳ chọn mặc định. Sau khi dùng phương thức này, tất cả hộp thông báo sẽ áp dụng các tuỳ chọn toàn cục này khi hiển thị.\n\n### ClosableType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --------- | ------------------------------- | --------- | --------- |\n| closeIcon | Icon đóng tuỳ biến | ReactNode | undefined |\n| onClose | Được kích hoạt khi thông báo đóng | Function | - |\n\n### Cấu hình chung\n\n`notification.config(options)`\n\n> Khi bạn dùng `ConfigProvider` để cấu hình chung, hệ thống sẽ tự động bật chế độ RTL theo mặc định.\n>\n> Khi muốn dùng riêng lẻ, bạn có thể bật chế độ RTL thông qua các thiết lập sau.\n\n#### notification.config\n\n" : "## API\n\n- `notification.success(config)`\n- `notification.error(config)`\n- `notification.info(config)`\n- `notification.warning(config)`\n- `notification.open(config)`\n- `notification.destroy(key?: String)`\n\nThe properties of config are as follows:\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| actions | Customized button group | ReactNode | - | × |\n| className | Customized CSS class | string | - | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closable | Whether to show the close button | boolean \\| [ClosableType](#closabletype) | true | × |\n| closeIcon | Custom close icon | ReactNode | true | ✓ |\n| description | The content of notification box (required) | ReactNode | - | × |\n| duration | Time in seconds before Notification is closed. When set to `0` or `false`, it will never be closed automatically | number \\| false | 4.5 | × |\n| showProgress | Show progress bar for auto-closing notification | boolean |  | × |\n| pauseOnHover | keep the timer running or not on hover | boolean | true | × |\n| icon | Customized icon | ReactNode | - | × |\n| key | The unique identifier of the Notification | string | - | × |\n| title | The title of notification box | ReactNode | - | × |\n| placement | Position of Notification, can be one of `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | string | `topRight` | × |\n| role | The semantics of notification content recognized by screen readers. The default value is `alert`. When set as the default value, the screen reader will promptly interrupt any ongoing content reading and prioritize the notification content for immediate attention. | `alert \\| status` | `alert` | × |\n| style | Customized inline style | [CSSProperties](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/e434515761b36830c3e58a970abf5186f005adac/types/react/index.d.ts#L794) | - | ✓ |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onClick | Specify a function that will be called when the notification is clicked | function | - | × |\n| onClose | Trigger when notification closed | function | - | × |\n| props | An object that can contain `data-*`, `aria-*`, or `role` props, to be put on the notification `div`. This currently only allows `data-testid` instead of `data-*` in TypeScript. See https://github.com/microsoft/TypeScript/issues/28960. | Object | - | × |\n\n- `notification.useNotification(config)`\n\nThe properties of config are as follows:\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| bottom | Distance from the bottom of the viewport, when `placement` is `bottom` `bottomRight` or `bottomLeft` (unit: pixels) | number | 24 | × |\n| closeIcon | Custom close icon | ReactNode | true | ✓ |\n| getContainer | Return the mount node for Notification | () => HTMLNode | () => document.body | × |\n| placement | Position of Notification, can be one of `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | string | `topRight` | × |\n| showProgress | Show progress bar for auto-closing notification | boolean |  | × |\n| pauseOnHover | keep the timer running or not on hover | boolean | true | × |\n| rtl | Whether to enable RTL mode | boolean | false | × |\n| stack | Notifications will be stacked when amount is over threshold | boolean \\| `{ threshold: number }` | `{ threshold: 3 }` | × |\n| top | Distance from the top of the viewport, when `placement` is `top` `topRight` or `topLeft` (unit: pixels) | number | 24 | × |\n| maxCount | Max Notification show, drop oldest if exceed limit | number | - | × |\n\n`notification` also provides a global `config()` method that can be used for specifying the default options. Once this method is used, all the notification boxes will take into account these globally defined options when displaying.\n\n### ClosableType\n\n| Property | Description | Type | Default |\n| --------- | ------------------------------- | --------- | --------- |\n| closeIcon | Custom close icon | ReactNode | undefined |\n| onClose | Trigger when notification close | Function | - |\n\n### Global configuration\n\n`notification.config(options)`\n\n> When you use `ConfigProvider` for global configuration, the system will automatically start RTL mode by default.\n>\n> When you want to use it alone, you can start the RTL mode through the following settings.\n\n#### notification.config\n\n", "```js\nnotification.config({\n  placement: 'bottomRight',\n  bottom: 50,\n  duration: 3,\n  rtl: true,\n});\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| bottom | Khoảng cách từ cạnh dưới của viewport, khi `placement` là `bottom` `bottomRight` hoặc `bottomLeft` (đơn vị: pixel) | number | 24 |\n| closeIcon | Icon đóng tuỳ biến | ReactNode | true |\n| duration | Thời gian (giây) trước khi Notification đóng. Khi đặt là 0 hoặc null, thông báo sẽ không bao giờ tự đóng | number | 4.5 |\n| getContainer | Trả về node để mount Notification, nhưng vẫn hiển thị toàn màn hình | () => HTMLNode | () => document.body |\n| placement | Vị trí của Notification, có thể là một trong `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` | string | `topRight` |\n| showProgress | Hiển thị thanh tiến trình cho thông báo tự đóng | boolean |  |\n| pauseOnHover | Có giữ bộ đếm thời gian chạy khi rê chuột vào hay không | boolean | true |\n| rtl | Có bật chế độ RTL hay không | boolean | false |\n| top | Khoảng cách từ cạnh trên của viewport, khi `placement` là `top` `topRight` hoặc `topLeft` (đơn vị: pixel) | number | 24 |\n| maxCount | Số Notification tối đa được hiển thị, bỏ cái cũ nhất nếu vượt giới hạn | number | - |\n\n## Semantic DOM" : "\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| bottom | Distance from the bottom of the viewport, when `placement` is `bottom` `bottomRight` or `bottomLeft` (unit: pixels) | number | 24 |\n| closeIcon | Custom close icon | ReactNode | true |\n| duration | Time in seconds before Notification is closed. When set to 0 or null, it will never be closed automatically | number | 4.5 |\n| getContainer | Return the mount node for Notification, but still display at fullScreen | () => HTMLNode | () => document.body |\n| placement | Position of Notification, can be one of `top` `topLeft` `topRight` `bottom` `bottomLeft` `bottomRight` | string | `topRight` |\n| showProgress | Show progress bar for auto-closing notification | boolean |  |\n| pauseOnHover | keep the timer running or not on hover | boolean | true |\n| rtl | Whether to enable RTL mode | boolean | false |\n| top | Distance from the top of the viewport, when `placement` is `top` `topRight` or `topLeft` (unit: pixels) | number | 24 |\n| maxCount | Max Notification show, drop oldest if exceed limit | number | - |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Notification" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Vì sao tôi không truy cập được context, redux, ConfigProvider `locale/prefixCls/theme` trong notification?\n\nKhi bạn gọi các phương thức của notification, thư viện tạo động một React instance bằng `ReactDOM.render`, chạy trong ngữ cảnh thực thi khác với code gốc của bạn.\n\nKhi cần thông tin context (như context của ConfigProvider), bạn có thể dùng `notification.useNotification` để lấy instance `api` và node `contextHolder`, rồi đặt nó vào children của bạn:\n\n" : "## FAQ\n\n### Why I can not access context, redux, ConfigProvider `locale/prefixCls/theme` in notification?\n\nWhen you call notification methods, the library dynamically creates a React instance using `ReactDOM.render`, which runs in a different execution context than your original code.\n\nWhen you need context info (like ConfigProvider context), you can use `notification.useNotification` to get `api` instance and `contextHolder` node. And put it in your children:\n\n", "```tsx\nconst [api, contextHolder] = notification.useNotification();\n\nreturn (\n  <Context1.Provider value=\"FABi\">\n    {/* contextHolder is inside Context1 which means api will get value of Context1 */}\n    {contextHolder}\n    <Context2.Provider value=\"Design\">\n      {/* contextHolder is outside Context2 which means api will **not** get value of Context2 */}\n    </Context2.Provider>\n  </Context1.Provider>\n);\n```", vi ? "\n\n**Lưu ý:** Bạn phải chèn `contextHolder` vào children khi dùng hook. Nếu không cần kết nối context, bạn có thể dùng phương thức gốc.\n\n> App wrapper component có thể dùng để đơn giản hoá vấn đề của `useNotification` và các phương thức khác cần cấy contextHolder thủ công.\n\n### Làm sao đặt prefixCls cho phương thức tĩnh?\n\nBạn có thể cấu hình bằng `ConfigProvider.config`\n\n### Vì sao `style={{ width: 'max-content' }}` không hoạt động trên Notification?\n\nNotification dùng layout chiều rộng cố định để style của thẻ xếp chồng luôn nhất quán. Vì vậy, các chiều rộng nội tại như `max-content`, `min-content` và `fit-content(...)` không được hỗ trợ trên node ngoài cùng của notification.\n\nNếu cần tuỳ biến chiều rộng của notification, hãy dùng component token `width`:\n\n" : "\n\n**Note:** You must insert `contextHolder` into your children with hooks. You can use origin method if you do not need context connection.\n\n> App wrapper component can be used to simplify the problem of `useNotification` and other methods that need to manually implant contextHolder.\n\n### How to set static methods prefixCls?\n\nYou can config with `ConfigProvider.config`\n\n### Why doesn't `style={{ width: 'max-content' }}` work on Notification?\n\nNotification uses a fixed-width layout so the stacked card style can stay consistent. Because of this, intrinsic widths such as `max-content`, `min-content`, and `fit-content(...)` are not supported on the outer notification node.\n\nIf you need to customize the notification width, use the component token `width`:\n\n", "```tsx\n<ConfigProvider\n  theme={{\n    components: {\n      Notification: {\n        width: 480,\n      },\n    },\n  }}\n>\n  <App />\n</ConfigProvider>\n```", vi ? "\n\nNếu chỉ cần nội dung tự co giãn theo kích thước, hãy render ReactNode riêng của bạn trong `title` hoặc `description`, rồi áp dụng `max-content` cho node bên trong thay vì root của notification." : "\n\nIf you only need the content to size itself, render your own ReactNode in `title` or `description`, and apply `max-content` to the inner node instead of the notification root."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Notification",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị thông báo toàn cục." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Hooks usage (recommended) */
export const HooksUsageRecommended: Story = {
  name: "Hooks usage (recommended)",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Dùng `notification.useNotification` để lấy `contextHolder`, giúp truy cập được context. Lưu ý: chúng tôi khuyên dùng cách đăng ký ở cấp cao nhất thay cho phương thức tĩnh `notification`, vì phương thức tĩnh không dùng được context, và dữ liệu của ConfigProvider sẽ không có tác dụng." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Duration after which the notification box is closed */
export const DurationAfterWhichTheNotificationBoxIsClosed: Story = {
  name: "Duration after which the notification box is closed",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "`Duration` dùng để chỉ định thời gian thông báo được giữ mở. Khi hết thời gian, thông báo sẽ tự đóng. Nếu không chỉ định, giá trị mặc định là 4.5 giây. Nếu đặt giá trị là 0, hộp thông báo sẽ không bao giờ tự đóng." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Notification with icon */
export const NotificationWithIcon: Story = {
  name: "Notification with icon",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Hộp thông báo có icon ở bên trái." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Custom close button */
export const CustomCloseButton: Story = {
  name: "Custom close button",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ biến style hoặc font của nút đóng." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Customized Icon */
export const CustomizedIcon: Story = {
  name: "Customized Icon",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Icon có thể được tuỳ biến thành bất kỳ react node nào." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Hộp thông báo có thể xuất hiện ở `top` `bottom` `topLeft` `topRight` `bottomLeft` hoặc `bottomRight` của viewport thông qua `placement`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Update Message Content */
export const UpdateMessageContent: Story = {
  name: "Update Message Content",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Cập nhật nội dung bằng key duy nhất." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Stack */
export const Stack: Story = {
  name: "Stack",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình xếp chồng, bật mặc định. Các thông báo sẽ được xếp chồng khi số lượng vượt quá `threshold`. Tối đa 3 thông báo được hiển thị trong chồng đã thu gọn." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Show with progress */
export const ShowWithProgress: Story = {
  name: "Show with progress",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị thanh tiến trình cho thông báo tự đóng." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Customize progress bar color */
export const CustomizeProgressBarColor: Story = {
  name: "Customize progress bar color",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ biến màu thanh tiến trình bằng cách cấu hình component token." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom semantic styles */
export const CustomSemanticStyles: Story = {
  name: "Custom semantic styles",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Notification bằng `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
