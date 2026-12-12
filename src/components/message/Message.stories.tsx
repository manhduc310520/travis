// Docs page and examples: message. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/hooks"
import Demo0Source from "./demo/hooks.tsx?raw"
import Demo1 from "./demo/other"
import Demo1Source from "./demo/other.tsx?raw"
import Demo2 from "./demo/duration"
import Demo2Source from "./demo/duration.tsx?raw"
import Demo3 from "./demo/stack"
import Demo3Source from "./demo/stack.tsx?raw"
import Demo4 from "./demo/loading"
import Demo4Source from "./demo/loading.tsx?raw"
import Demo5 from "./demo/thenable"
import Demo5Source from "./demo/thenable.tsx?raw"
import Demo6 from "./demo/style-class"
import Demo6Source from "./demo/style-class.tsx?raw"
import Demo7 from "./demo/update"
import Demo7Source from "./demo/update.tsx?raw"
import Demo8 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị thông báo toàn cục làm phản hồi cho thao tác của người dùng." : "Display global messages as feedback in response to user operations."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Để phản hồi các trạng thái như thành công, cảnh báo, lỗi, v.v.\n- Thông báo hiển thị ở giữa phía trên và tự động biến mất, là một lời nhắc nhẹ nhàng, không làm gián đoạn.\n\n## Ví dụ" : "## When To Use\n\n- To provide feedback such as success, warning, error etc.\n- A message is displayed at top and center and will be dismissed automatically, as a non-interrupting light-weighted prompt.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="message-demo-hooks" title="Hooks usage (recommended)" of={HooksUsageRecommended} code={Demo0Source}>
        <DocMarkdown>{vi ? "Dùng `message.useMessage` để lấy `contextHolder`, giúp truy cập được context. Lưu ý: chúng tôi khuyên dùng cách đăng ký ở cấp cao nhất thay cho phương thức tĩnh `message`, vì phương thức tĩnh không dùng được context, và dữ liệu của ConfigProvider sẽ không có tác dụng." : "Use `message.useMessage` to get `contextHolder` with context accessible issue. Please note that, we recommend to use top level registration instead of `message` static method, because static method cannot consume context, and ConfigProvider data will not work."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-other" title="Other types of message" of={OtherTypesOfMessage} code={Demo1Source}>
        <DocMarkdown>{vi ? "Các thông báo loại thành công, lỗi và cảnh báo." : "Messages of success, error and warning types."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-duration" title="Customize duration" of={CustomizeDuration} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tuỳ biến thời gian hiển thị thông báo từ mặc định `3s` thành `10s`." : "Customize message display duration from default `3s` to `10s`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-stack" title="Stack" of={Stack} code={Demo3Source}>
        <DocMarkdown>{vi ? "Cấu hình xếp chồng, tắt mặc định. Các thông báo sẽ được xếp chồng khi số lượng vượt quá `threshold`. Chỉ thông báo mới nhất được hiển thị trong chồng đã thu gọn." : "Stack configuration, disabled by default. Messages will be stacked when the amount is over `threshold`. Only the latest message is shown in the collapsed stack."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-loading" title="Message with loading indicator" of={MessageWithLoadingIndicator} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hiển thị chỉ báo đang tải toàn cục, tự biến mất một cách bất đồng bộ." : "Display a global loading indicator, which is dismissed by itself asynchronously."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-thenable" title="Promise interface" of={PromiseInterface} code={Demo5Source}>
        <DocMarkdown>{vi ? "`message` cung cấp interface promise cho `onClose`. Ví dụ trên sẽ hiển thị một thông báo mới khi thông báo cũ sắp đóng." : "`message` provides a promise interface for `onClose`. The above example will display a new message when the old message is about to close."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-style-class" title="Custom semantic styles" of={CustomSemanticStyles} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong thông báo bằng `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of messages with `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="message-demo-update" title="Update Message Content" of={UpdateMessageContent} code={Demo7Source}>
        <DocMarkdown>{vi ? "Cập nhật nội dung thông báo bằng `key` duy nhất." : "Update message content with unique `key`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\nComponent này cung cấp một số phương thức tĩnh, cách dùng và tham số như sau:\n\n- `message.success(content, [duration], onClose)`\n- `message.error(content, [duration], onClose)`\n- `message.info(content, [duration], onClose)`\n- `message.warning(content, [duration], onClose)`\n- `message.loading(content, [duration], onClose)`\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| content | Nội dung của thông báo | ReactNode \\| config | - |\n| duration | Thời gian (giây) trước khi tự đóng, không tự đóng nếu đặt là 0 | number | 3 |\n| onClose | Chỉ định hàm sẽ được gọi khi thông báo đóng | function | - |\n\n`afterClose` có thể được gọi trong interface thenable:\n\n- `message[level](content, [duration]).then(afterClose)`\n- `message[level](content, [duration], onClose).then(afterClose)`\n\ntrong đó `level` là một trong các phương thức tĩnh của `message`. Kết quả của phương thức `then` sẽ là một Promise.\n\nHỗ trợ truyền tham số được gói trong một object:\n\n- `message.open(config)`\n- `message.success(config)`\n- `message.error(config)`\n- `message.info(config)`\n- `message.warning(config)`\n- `message.loading(config)`\n\nCác thuộc tính của config như sau:\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| className | CSS class tuỳ biến | string | - | ✓ |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| content | Nội dung của thông báo | ReactNode | - | × |\n| duration | Thời gian (giây) trước khi tự đóng, không tự đóng nếu đặt là 0 | number | 3 | × |\n| icon | Icon tuỳ biến | ReactNode | - | × |\n| pauseOnHover | Có giữ bộ đếm thời gian chạy khi rê chuột vào hay không | boolean | true | × |\n| key | Định danh duy nhất của Message | string \\| number | - | × |\n| style | Style inline tuỳ biến | [CSSProperties](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/e434515761b36830c3e58a970abf5186f005adac/types/react/index.d.ts#L794) | - | ✓ |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onClick | Chỉ định hàm sẽ được gọi khi bấm vào thông báo | function | - | × |\n| onClose | Chỉ định hàm sẽ được gọi khi thông báo đóng | function | - | × |\n\n### Phương thức tĩnh toàn cục\n\nCũng có sẵn các phương thức để cấu hình toàn cục và huỷ:\n\n- `message.config(options)`\n- `message.destroy()`\n\n> dùng `message.destroy(key)` để xoá một thông báo.\n\n#### message.config\n\n> Khi bạn dùng `ConfigProvider` để cấu hình chung, hệ thống sẽ tự động bật chế độ RTL theo mặc định.\n>\n> Khi muốn dùng riêng lẻ, bạn có thể bật chế độ RTL thông qua các thiết lập sau.\n\n" : "## API\n\nThis component provides some static methods, with usage and arguments as following:\n\n- `message.success(content, [duration], onClose)`\n- `message.error(content, [duration], onClose)`\n- `message.info(content, [duration], onClose)`\n- `message.warning(content, [duration], onClose)`\n- `message.loading(content, [duration], onClose)`\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| content | The content of the message | ReactNode \\| config | - |\n| duration | Time(seconds) before auto-dismiss, don't dismiss if set to 0 | number | 3 |\n| onClose | Specify a function that will be called when the message is closed | function | - |\n\n`afterClose` can be called in thenable interface:\n\n- `message[level](content, [duration]).then(afterClose)`\n- `message[level](content, [duration], onClose).then(afterClose)`\n\nwhere `level` refers one static methods of `message`. The result of `then` method will be a Promise.\n\nSupports passing parameters wrapped in an object:\n\n- `message.open(config)`\n- `message.success(config)`\n- `message.error(config)`\n- `message.info(config)`\n- `message.warning(config)`\n- `message.loading(config)`\n\nThe properties of config are as follows:\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| className | Customized CSS class | string | - | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| content | The content of the message | ReactNode | - | × |\n| duration | Time(seconds) before auto-dismiss, don't dismiss if set to 0 | number | 3 | × |\n| icon | Customized Icon | ReactNode | - | × |\n| pauseOnHover | keep the timer running or not on hover | boolean | true | × |\n| key | The unique identifier of the Message | string \\| number | - | × |\n| style | Customized inline style | [CSSProperties](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/e434515761b36830c3e58a970abf5186f005adac/types/react/index.d.ts#L794) | - | ✓ |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onClick | Specify a function that will be called when the message is clicked | function | - | × |\n| onClose | Specify a function that will be called when the message is closed | function | - | × |\n\n### Global static methods\n\nMethods for global configuration and destruction are also provided:\n\n- `message.config(options)`\n- `message.destroy()`\n\n> use `message.destroy(key)` to remove a message.\n\n#### message.config\n\n> When you use `ConfigProvider` for global configuration, the system will automatically start RTL mode by default.\n>\n> When you want to use it alone, you can start the RTL mode through the following settings.\n\n", "```js\nmessage.config({\n  top: 100,\n  duration: 2,\n  maxCount: 3,\n  rtl: true,\n  prefixCls: 'my-message',\n});\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| duration | Thời gian trước khi tự đóng, tính bằng giây | number | 3 | × |\n| getContainer | Trả về node để mount Message, nhưng vẫn hiển thị toàn màn hình | () => HTMLElement | () => document.body | × |\n| maxCount | Số thông báo tối đa được hiển thị, bỏ cái cũ nhất nếu vượt giới hạn | number | - | × |\n| prefixCls | className tiền tố của node message | string | `fabi-message` | × |\n| rtl | Có bật chế độ RTL hay không | boolean | false | × |\n| stack | Các thông báo sẽ được xếp chồng khi số lượng vượt quá ngưỡng. Chỉ thông báo mới nhất được hiển thị trong chồng đã thu gọn | boolean \\| `{ threshold: number }` | false | × |\n| top | Khoảng cách từ phía trên | string \\| number | 8 | × |\n\n## Semantic DOM" : "\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| duration | Time before auto-dismiss, in seconds | number | 3 | × |\n| getContainer | Return the mount node for Message, but still display at fullScreen | () => HTMLElement | () => document.body | × |\n| maxCount | Max message show, drop oldest if exceed limit | number | - | × |\n| prefixCls | The prefix className of message node | string | `fabi-message` | × |\n| rtl | Whether to enable RTL mode | boolean | false | × |\n| stack | Messages will be stacked when amount is over threshold. Only the latest message is shown in the collapsed stack | boolean \\| `{ threshold: number }` | false | × |\n| top | Distance from top | string \\| number | 8 | × |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Message" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Vì sao tôi không truy cập được context, redux, ConfigProvider `locale/prefixCls/theme` trong message?\n\nthư viện tạo động một React instance bằng `ReactDOM.render` khi gọi các phương thức của message, nên context của nó khác với context nơi code gốc được đặt.\n\nKhi cần thông tin context (như context của ConfigProvider), bạn có thể dùng `message.useMessage` để lấy instance `api` và node `contextHolder`, rồi đặt nó vào children của bạn:\n\n" : "## FAQ\n\n### Why I can not access context, redux, ConfigProvider `locale/prefixCls/theme` in message?\n\nThe library will dynamic create React instance by `ReactDOM.render` when call message methods. Whose context is different with origin code located context.\n\nWhen you need context info (like ConfigProvider context), you can use `message.useMessage` to get `api` instance and `contextHolder` node. And put it in your children:\n\n", "```tsx\nconst [api, contextHolder] = message.useMessage();\n\nreturn (\n  <Context1.Provider value=\"FABi\">\n    {/* contextHolder is inside Context1 which means api will get value of Context1 */}\n    {contextHolder}\n    <Context2.Provider value=\"Design\">\n      {/* contextHolder is outside Context2 which means api will **not** get value of Context2 */}\n    </Context2.Provider>\n  </Context1.Provider>\n);\n```", vi ? "\n\n**Lưu ý:** Bạn phải chèn `contextHolder` vào children khi dùng hook. Nếu không cần kết nối context, bạn có thể dùng phương thức gốc.\n\n> App Package Component có thể dùng để đơn giản hoá vấn đề của `useMessage` và các phương thức khác cần cấy contextHolder thủ công.\n\n### Làm sao đặt prefixCls cho phương thức tĩnh?\n\nBạn có thể cấu hình bằng `ConfigProvider.config`" : "\n\n**Note:** You must insert `contextHolder` into your children with hooks. You can use origin method if you do not need context connection.\n\n> App Package Component can be used to simplify the problem of `useMessage` and other methods that need to manually implant contextHolder.\n\n### How to set static methods prefixCls?\n\nYou can config with `ConfigProvider.config`"].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Message",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị thông báo toàn cục làm phản hồi cho thao tác của người dùng." } },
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
      description: { story: "Dùng `message.useMessage` để lấy `contextHolder`, giúp truy cập được context. Lưu ý: chúng tôi khuyên dùng cách đăng ký ở cấp cao nhất thay cho phương thức tĩnh `message`, vì phương thức tĩnh không dùng được context, và dữ liệu của ConfigProvider sẽ không có tác dụng." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Other types of message */
export const OtherTypesOfMessage: Story = {
  name: "Other types of message",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Các thông báo loại thành công, lỗi và cảnh báo." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Customize duration */
export const CustomizeDuration: Story = {
  name: "Customize duration",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ biến thời gian hiển thị thông báo từ mặc định `3s` thành `10s`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Stack */
export const Stack: Story = {
  name: "Stack",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình xếp chồng, tắt mặc định. Các thông báo sẽ được xếp chồng khi số lượng vượt quá `threshold`. Chỉ thông báo mới nhất được hiển thị trong chồng đã thu gọn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Message with loading indicator */
export const MessageWithLoadingIndicator: Story = {
  name: "Message with loading indicator",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị chỉ báo đang tải toàn cục, tự biến mất một cách bất đồng bộ." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Promise interface */
export const PromiseInterface: Story = {
  name: "Promise interface",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "`message` cung cấp interface promise cho `onClose`. Ví dụ trên sẽ hiển thị một thông báo mới khi thông báo cũ sắp đóng." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom semantic styles */
export const CustomSemanticStyles: Story = {
  name: "Custom semantic styles",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong thông báo bằng `classNames` và `styles`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Update Message Content */
export const UpdateMessageContent: Story = {
  name: "Update Message Content",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Cập nhật nội dung thông báo bằng `key` duy nhất." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
