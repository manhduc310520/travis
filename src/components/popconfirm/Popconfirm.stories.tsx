// Docs page and examples: popconfirm. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/locale"
import Demo1Source from "./demo/locale.tsx?raw"
import Demo2 from "./demo/placement"
import Demo2Source from "./demo/placement.tsx?raw"
import Demo3 from "./demo/shift"
import Demo3Source from "./demo/shift.tsx?raw"
import Demo4 from "./demo/dynamic-trigger"
import Demo4Source from "./demo/dynamic-trigger.tsx?raw"
import Demo5 from "./demo/icon"
import Demo5Source from "./demo/icon.tsx?raw"
import Demo6 from "./demo/async"
import Demo6Source from "./demo/async.tsx?raw"
import Demo7 from "./demo/promise"
import Demo7Source from "./demo/promise.tsx?raw"
import Demo8 from "./demo/style-class"
import Demo8Source from "./demo/style-class.tsx?raw"
import Demo9 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Bật lên hộp xác nhận dạng bong bóng cho một hành động." : "Pop up a bubble confirmation box for an action."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nMột hộp thoại đơn giản, gọn nhẹ dùng để yêu cầu người dùng xác nhận.\n\nĐiểm khác với hộp thoại modal `confirm` là nó nhẹ hơn so với modal xác nhận toàn màn hình được bật lên theo kiểu tĩnh.\n\n## Ví dụ" : "## When To Use\n\nA simple and compact dialog used for asking for user confirmation.\n\nThe difference with the `confirm` modal dialog is that it's more lightweight than the static popped full-screen confirm modal.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="popconfirm-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Ví dụ cơ bản hỗ trợ các prop title và description của hộp xác nhận." : "The basic example supports the title and description props of confirmation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-locale" title="Locale text" of={LocaleText} code={Demo1Source}>
        <DocMarkdown>{vi ? "Đặt các prop `okText` và `cancelText` để tuỳ biến nhãn của nút." : "Set `okText` and `cancelText` props to customize the button's labels."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-placement" title="Placement" of={Placement} code={Demo2Source}>
        <DocMarkdown>{vi ? "Có 12 tuỳ chọn `placement`. Dùng `arrow: { pointAtCenter: true }` nếu muốn mũi tên trỏ vào giữa phần tử đích." : "There are 12 `placement` options available. Use `arrow: { pointAtCenter: true }` if you want the arrow to point at the center of target."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-shift" title="Auto Shift" of={AutoShift} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tự động điều chỉnh vị trí Popup và mũi tên khi Popconfirm ở gần mép màn hình. Sẽ tràn ra ngoài màn hình khi vượt quá giới hạn." : "Auto adjust Popup and arrow position when Popconfirm is close to the edge of the screen. Will be out of screen when exceed limitation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-dynamic-trigger" title="Conditional trigger" of={ConditionalTrigger} code={Demo4Source}>
        <DocMarkdown>{vi ? "Cho hộp bật lên trong một số điều kiện." : "Make it pop up under some conditions."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-icon" title="Customize icon" of={CustomizeIcon} code={Demo5Source}>
        <DocMarkdown>{vi ? "Đặt prop `icon` để tuỳ biến icon." : "Set `icon` props to customize the icon."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-async" title="Asynchronously close" of={AsynchronouslyClose} code={Demo6Source}>
        <DocMarkdown>{vi ? "Đóng popconfirm một cách bất đồng bộ khi bấm nút OK. Ví dụ, bạn có thể dùng mẫu này khi gửi một form." : "Asynchronously close a popconfirm when a the OK button is pressed. For example, you can use this pattern when you submit a form."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-promise" title="Asynchronously close on Promise" of={AsynchronouslyCloseOnPromise} code={Demo7Source}>
        <DocMarkdown>{vi ? "Đóng popconfirm một cách bất đồng bộ khi bấm nút OK. Ví dụ, bạn có thể dùng mẫu này khi gửi một form." : "Asynchronously close a popconfirm when the OK button is pressed. For example, you can use this pattern when you submit a form."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popconfirm-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Popconfirm bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Popconfirm by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| cancelButtonProps | Các prop của nút huỷ | ButtonProps | - | × |\n| cancelText | Chữ của nút Huỷ | string | `Cancel` | × |\n| disabled | Có hiển thị popconfirm khi bấm vào childrenNode của nó hay không | boolean | false | × |\n| icon | Tuỳ biến icon của hộp xác nhận | ReactNode | &lt;ExclamationCircleFilled /> | × |\n| okButtonProps | Các prop của nút ok | ButtonProps | - | × |\n| okText | Chữ của nút Xác nhận | string | `OK` | × |\n| okType | `type` của nút Xác nhận | string | `primary` | × |\n| showCancel | Hiển thị nút huỷ | boolean | true | × |\n| title | Tiêu đề của hộp xác nhận | ReactNode \\| () => ReactNode | - | × |\n| description | Mô tả cho tiêu đề của hộp xác nhận | ReactNode \\| () => ReactNode | - | × |\n| onCancel | Hàm callback khi huỷ | function(e) | - | × |\n| onConfirm | Hàm callback khi xác nhận | function(e) | - | × |\n| onPopupClick | Hàm callback khi bấm vào popup | function(e) | - | × |\n\n> Các API sau dùng chung cho Tooltip, Popconfirm, Popover.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| align | Cấu hình căn vị trí, xem [dom-align](https://github.com/yiminghe/dom-align) | object | - | × |\n| arrow | Đổi trạng thái hiển thị của mũi tên và việc mũi tên có trỏ vào giữa phần tử đích hay không. | boolean \\| { pointAtCenter: boolean } | true | ✓ |\n| autoAdjustOverflow | Tự động đổi vị trí popup khi popup tràn ra ngoài màn hình | boolean | true | × |\n| color | Màu nền | string | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Thẻ nổi có mở sẵn hay không | boolean | false | × |\n| destroyOnHidden | Có huỷ DOM khi đóng hay không | boolean | false | × |\n| fresh | Mặc định Tooltip giữ nguyên nội dung khi đã đóng. Bật thuộc tính này để nội dung luôn được cập nhật | boolean | false | × |\n| getPopupContainer | Phần tử DOM chứa thẻ nổi; mặc định tạo một phần tử `div` trong `body` | (triggerNode: HTMLElement) => HTMLElement | () => document.body | × |\n| mouseEnterDelay | Thời gian chờ (giây) trước khi thẻ nổi hiện ra khi rê chuột vào | number | 0.1 | ✓ |\n| mouseLeaveDelay | Thời gian chờ (giây) trước khi thẻ nổi ẩn đi khi rê chuột ra | number | 0.1 | ✓ |\n| placement | Vị trí của thẻ nổi so với phần tử đích, một trong các giá trị `top` `left` `right` `bottom` `topLeft` `topRight` `bottomLeft` `bottomRight` `leftTop` `leftBottom` `rightTop` `rightBottom` | string | `top` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Cách mở thẻ nổi. Truyền một mảng để dùng nhiều cách cùng lúc | `hover` \\| `focus` \\| `click` \\| `contextMenu` \\| Array&lt;string> | `hover` | ✓ |\n| open | Thẻ nổi có đang mở hay không. | boolean | false | × |\n| zIndex | Cấu hình `z-index` của Tooltip | number | - | × |\n| onOpenChange | Callback khi thẻ nổi được mở hoặc đóng | (open: boolean) => void | - | × |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| cancelButtonProps | The cancel button props | ButtonProps | - | × |\n| cancelText | The text of the Cancel button | string | `Cancel` | × |\n| disabled | Whether show popconfirm when click its childrenNode | boolean | false | × |\n| icon | Customize icon of confirmation | ReactNode | &lt;ExclamationCircleFilled /> | × |\n| okButtonProps | The ok button props | ButtonProps | - | × |\n| okText | The text of the Confirm button | string | `OK` | × |\n| okType | Button `type` of the Confirm button | string | `primary` | × |\n| showCancel | Show cancel button | boolean | true | × |\n| title | The title of the confirmation box | ReactNode \\| () => ReactNode | - | × |\n| description | The description of the confirmation box title | ReactNode \\| () => ReactNode | - | × |\n| onCancel | A callback of cancel | function(e) | - | × |\n| onConfirm | A callback of confirmation | function(e) | - | × |\n| onPopupClick | A callback of popup click | function(e) | - | × |\n\n> The following APIs are shared by Tooltip, Popconfirm, Popover.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| align | Please refer to the settings [dom-align](https://github.com/yiminghe/dom-align) | object | - | × |\n| arrow | Change arrow's visible state and change whether the arrow is pointed at the center of target. | boolean \\| { pointAtCenter: boolean } | true | ✓ |\n| autoAdjustOverflow | Whether to adjust popup placement automatically when popup is off screen | boolean | true | × |\n| color | The background color | string | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Whether the floating tooltip card is open by default | boolean | false | × |\n| destroyOnHidden | Whether destroy dom when close | boolean | false | × |\n| fresh | Tooltip will cache content when it is closed by default. Setting this property will always keep updating | boolean | false | × |\n| getPopupContainer | The DOM container of the tip, the default behavior is to create a `div` element in `body` | (triggerNode: HTMLElement) => HTMLElement | () => document.body | × |\n| mouseEnterDelay | Delay in seconds, before tooltip is shown on mouse enter | number | 0.1 | ✓ |\n| mouseLeaveDelay | Delay in seconds, before tooltip is hidden on mouse leave | number | 0.1 | ✓ |\n| placement | The position of the tooltip relative to the target, which can be one of `top` `left` `right` `bottom` `topLeft` `topRight` `bottomLeft` `bottomRight` `leftTop` `leftBottom` `rightTop` `rightBottom` | string | `top` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Tooltip trigger mode. Could be multiple by passing an array | `hover` \\| `focus` \\| `click` \\| `contextMenu` \\| Array&lt;string> | `hover` | ✓ |\n| open | Whether the floating tooltip card is open or not. | boolean | false | × |\n| zIndex | Config `z-index` of Tooltip | number | - | × |\n| onOpenChange | Callback executed when visibility of the tooltip card is changed | (open: boolean) => void | - | × |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo9 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Popconfirm" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n> Các câu hỏi sau áp dụng cho Tooltip, Popconfirm, Popover.\n\n### Vì sao đôi khi ở strict mode xuất hiện cảnh báo `findDOMNode is deprecated`?\n\nDo cách `@rc-component/trigger` được viết. `@rc-component/trigger` yêu cầu phần tử con nhận ref, nếu không sẽ quay về dùng findDOMNode, nên phần tử con cần là thẻ HTML gốc. Nếu không phải, bạn cần dùng `React.forwardRef` để chuyển `ref` xuống thẻ HTML gốc.\n\n### Vì sao tooltip của component tự viết không mở?\n\nHãy đảm bảo phần tử con nhận các sự kiện `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus` và `onClick`. Nếu bạn tự viết component mà không khai báo rõ các sự kiện chuột và con trỏ này làm prop, tooltip sẽ không bao giờ hiện.\n\n### Vị trí hiển thị được tính thế nào?\n\nThẻ nổi theo cấu hình `placement` khi màn hình đủ chỗ, và lật sang phía đối diện khi không đủ chỗ (ví dụ `top` sang `bottom` hoặc `topLeft` sang `bottomLeft`). Các hướng đơn như `top` `bottom` `left` `right` sẽ tự dịch chuyển trong khung nhìn:\n\nKhi `placement` căn theo cạnh như `topLeft` `bottomRight`, thẻ nổi chỉ lật chứ không dịch chuyển.\n\n### Làm sao hỗ trợ thao tác bằng bàn phím?\n\nMặc định Tooltip và các component tương tự mở khi `hover` chứ không phải khi `focus`, nên không phản hồi sự kiện focus từ bàn phím. Muốn component hỗ trợ bàn phím, bạn có thể bật theo các cách sau:\n\n- **Bật cho một component**: đặt thuộc tính `trigger` có `focus`, ví dụ `trigger=\"focus\"` hoặc `trigger={['hover', 'focus']}`.\n- **Bật cho toàn ứng dụng**: dùng `ConfigProvider` để cấu hình chung, để mọi component liên quan trong ứng dụng mặc định mở khi được focus bằng bàn phím.\n\n" : "## FAQ\n\n> The following FAQ applies to Tooltip, Popconfirm, Popover components.\n\n### Why does the warning `findDOMNode is deprecated` sometimes appear in strict mode?\n\nThis is due to the implementation of `@rc-component/trigger`. `@rc-component/trigger` forces children to accept ref, otherwise it will fall back to findDOMNode, so children need to be native html tags. If not, you need to use `React.forwardRef` transparently passes `ref` to native html tags.\n\n### Why is the tooltip for my custom component not opening?\n\nPlease ensure that the child node to accept `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus`, and `onClick` events, If you create your own component and do not explicitly add these mouse and pointer events as props, the tooltip will never appear.\n\n### What's the placement logic?\n\nIt will follow `placement` config when screen has enough space. And flip when space is not enough (Such as `top` to `bottom` or `topLeft` to `bottomLeft`). Single direction such as `top` `bottom` `left` `right` will auto shift on the view:\n\nWhen `placement` is set to edge align such as `topLeft` `bottomRight`, it will only do flip but not do shift.\n\n### How to support keyboard accessibility?\n\nBy default, Tooltip and similar components trigger on `hover` rather than `focus`, so they will not respond to keyboard focus events. If you want the component to support keyboard accessibility, you can enable it in the following ways:\n\n- **Enable for a single component**: Set the `trigger` property to include `focus`, for example `trigger=\"focus\"` or `trigger={['hover', 'focus']}`.\n- **Enable globally**: Use `ConfigProvider` to set global configuration, so all relevant components across your application support keyboard focus trigger by default.\n\n", "```jsx\nimport { ConfigProvider, Tooltip, Button } from '@fabi/ui';\n\n// Single component\n<Tooltip trigger={['hover', 'focus']} title=\"Title\">\n  <Button>Button</Button>\n</Tooltip>\n\n// Global configuration\n<ConfigProvider\n  tooltip={{ trigger: ['hover', 'focus'] }}\n  popover={{ trigger: ['hover', 'focus'] }}\n  popconfirm={{ trigger: ['hover', 'focus'] }}\n>\n  <App />\n</ConfigProvider>\n```", vi ? "\n\nĐể xem thêm câu hỏi, vui lòng tham khảo Tooltip FAQ." : "\n\nFor more questions, please refer to Tooltip FAQ."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Popconfirm",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Bật lên hộp xác nhận dạng bong bóng cho một hành động." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ cơ bản hỗ trợ các prop title và description của hộp xác nhận." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Locale text */
export const LocaleText: Story = {
  name: "Locale text",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Đặt các prop `okText` và `cancelText` để tuỳ biến nhãn của nút." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Có 12 tuỳ chọn `placement`. Dùng `arrow: { pointAtCenter: true }` nếu muốn mũi tên trỏ vào giữa phần tử đích." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Auto Shift */
export const AutoShift: Story = {
  name: "Auto Shift",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tự động điều chỉnh vị trí Popup và mũi tên khi Popconfirm ở gần mép màn hình. Sẽ tràn ra ngoài màn hình khi vượt quá giới hạn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Conditional trigger */
export const ConditionalTrigger: Story = {
  name: "Conditional trigger",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Cho hộp bật lên trong một số điều kiện." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Customize icon */
export const CustomizeIcon: Story = {
  name: "Customize icon",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Đặt prop `icon` để tuỳ biến icon." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Asynchronously close */
export const AsynchronouslyClose: Story = {
  name: "Asynchronously close",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Đóng popconfirm một cách bất đồng bộ khi bấm nút OK. Ví dụ, bạn có thể dùng mẫu này khi gửi một form." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Asynchronously close on Promise */
export const AsynchronouslyCloseOnPromise: Story = {
  name: "Asynchronously close on Promise",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Đóng popconfirm một cách bất đồng bộ khi bấm nút OK. Ví dụ, bạn có thể dùng mẫu này khi gửi một form." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Popconfirm bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}
