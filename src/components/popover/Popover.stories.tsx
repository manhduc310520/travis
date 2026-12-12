// Docs page and examples: popover. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Popover, Button } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/triggerType"
import Demo1Source from "./demo/triggerType.tsx?raw"
import Demo2 from "./demo/placement"
import Demo2Source from "./demo/placement.tsx?raw"
import Demo3 from "./demo/arrow"
import Demo3Source from "./demo/arrow.tsx?raw"
import Demo4 from "./demo/shift"
import Demo4Source from "./demo/shift.tsx?raw"
import Demo5 from "./demo/control"
import Demo5Source from "./demo/control.tsx?raw"
import Demo6 from "./demo/hover-with-click"
import Demo6Source from "./demo/hover-with-click.tsx?raw"
import Demo7 from "./demo/style-class"
import Demo7Source from "./demo/style-class.tsx?raw"
import Demo8 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"content":{"description":"Nội dung của card"},"title":{"description":"Tiêu đề của card"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Card nổi hiện ra khi nhấp/rê chuột vào một phần tử." : "The floating card pops up when clicking/mouse hovering over an element."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nMenu popup đơn giản để cung cấp thêm thông tin hoặc thao tác.\n\nSo với `Tooltip`, ngoài thông tin, card `Popover` còn có thể cung cấp các phần tử hành động như liên kết và nút.\n\n## Ví dụ" : "## When To Use\n\nA simple popup menu to provide extra information or operations.\n\nComparing with `Tooltip`, besides information `Popover` card can also provide action elements like links and buttons.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="popover-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Ví dụ cơ bản nhất. Kích thước của lớp nổi phụ thuộc vào vùng nội dung." : "The most basic example. The size of the floating layer depends on the contents region."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-triggertype" title="Three ways to trigger" of={ThreeWaysToTrigger} code={Demo1Source}>
        <DocMarkdown>{vi ? "Kích hoạt bằng nhấp chuột, focus và rê chuột vào." : "Mouse to click, focus and move in."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-placement" title="Placement" of={Placement} code={Demo2Source}>
        <DocMarkdown>{vi ? "Có 12 tuỳ chọn `placement`." : "There are 12 `placement` options available."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-arrow" title="Arrow" of={Arrow} code={Demo3Source}>
        <DocMarkdown>{vi ? "Ẩn mũi tên bằng `arrow`." : "Hide arrow by `arrow`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-shift" title="Auto Shift" of={AutoShift} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tự động điều chỉnh vị trí Popup và mũi tên khi Popover ở gần mép màn hình. Sẽ tràn ra ngoài màn hình khi vượt quá giới hạn." : "Auto adjust Popup and arrow position when Popover is close to the edge of the screen. Will be out of screen when exceed limitation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-control" title="Controlling the close of the dialog" of={ControllingTheCloseOfTheDialog} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng prop `open` để điều khiển việc hiển thị card." : "Use `open` prop to control the display of the card."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-hover-with-click" title="Hover with click popover" of={HoverWithClickPopover} code={Demo6Source}>
        <DocMarkdown>{vi ? "Ví dụ sau cho thấy cách tạo popover có thể vừa rê chuột vừa nhấp chuột." : "The following example shows how to create a popover which can be hovered and clicked."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="popover-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Popover bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Popover by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| content | Nội dung của card | ReactNode \\| () => ReactNode | - | × |\n| title | Tiêu đề của card | ReactNode \\| () => ReactNode | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n> Các API sau dùng chung cho Tooltip, Popconfirm, Popover.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| align | Cấu hình căn vị trí, xem [dom-align](https://github.com/yiminghe/dom-align) | object | - | × |\n| arrow | Đổi trạng thái hiển thị của mũi tên và việc mũi tên có trỏ vào giữa phần tử đích hay không. | boolean \\| { pointAtCenter: boolean } | true | ✓ |\n| autoAdjustOverflow | Tự động đổi vị trí popup khi popup tràn ra ngoài màn hình | boolean | true | × |\n| color | Màu nền | string | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Thẻ nổi có mở sẵn hay không | boolean | false | × |\n| destroyOnHidden | Có huỷ DOM khi đóng hay không | boolean | false | × |\n| fresh | Mặc định Tooltip giữ nguyên nội dung khi đã đóng. Bật thuộc tính này để nội dung luôn được cập nhật | boolean | false | × |\n| getPopupContainer | Phần tử DOM chứa thẻ nổi; mặc định tạo một phần tử `div` trong `body` | (triggerNode: HTMLElement) => HTMLElement | () => document.body | × |\n| mouseEnterDelay | Thời gian chờ (giây) trước khi thẻ nổi hiện ra khi rê chuột vào | number | 0.1 | ✓ |\n| mouseLeaveDelay | Thời gian chờ (giây) trước khi thẻ nổi ẩn đi khi rê chuột ra | number | 0.1 | ✓ |\n| placement | Vị trí của thẻ nổi so với phần tử đích, một trong các giá trị `top` `left` `right` `bottom` `topLeft` `topRight` `bottomLeft` `bottomRight` `leftTop` `leftBottom` `rightTop` `rightBottom` | string | `top` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Cách mở thẻ nổi. Truyền một mảng để dùng nhiều cách cùng lúc | `hover` \\| `focus` \\| `click` \\| `contextMenu` \\| Array&lt;string> | `hover` | ✓ |\n| open | Thẻ nổi có đang mở hay không. | boolean | false | × |\n| zIndex | Cấu hình `z-index` của Tooltip | number | - | × |\n| onOpenChange | Callback khi thẻ nổi được mở hoặc đóng | (open: boolean) => void | - | × |\n\n## Lưu ý\n\nHãy đảm bảo node con của `Popover` nhận được các sự kiện `onMouseEnter`, `onMouseLeave`, `onFocus`, `onClick`.\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default value | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| content | Content of the card | ReactNode \\| () => ReactNode | - | × |\n| title | Title of the card | ReactNode \\| () => ReactNode | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n> The following APIs are shared by Tooltip, Popconfirm, Popover.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| align | Please refer to the settings [dom-align](https://github.com/yiminghe/dom-align) | object | - | × |\n| arrow | Change arrow's visible state and change whether the arrow is pointed at the center of target. | boolean \\| { pointAtCenter: boolean } | true | ✓ |\n| autoAdjustOverflow | Whether to adjust popup placement automatically when popup is off screen | boolean | true | × |\n| color | The background color | string | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Whether the floating tooltip card is open by default | boolean | false | × |\n| destroyOnHidden | Whether destroy dom when close | boolean | false | × |\n| fresh | Tooltip will cache content when it is closed by default. Setting this property will always keep updating | boolean | false | × |\n| getPopupContainer | The DOM container of the tip, the default behavior is to create a `div` element in `body` | (triggerNode: HTMLElement) => HTMLElement | () => document.body | × |\n| mouseEnterDelay | Delay in seconds, before tooltip is shown on mouse enter | number | 0.1 | ✓ |\n| mouseLeaveDelay | Delay in seconds, before tooltip is hidden on mouse leave | number | 0.1 | ✓ |\n| placement | The position of the tooltip relative to the target, which can be one of `top` `left` `right` `bottom` `topLeft` `topRight` `bottomLeft` `bottomRight` `leftTop` `leftBottom` `rightTop` `rightBottom` | string | `top` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Tooltip trigger mode. Could be multiple by passing an array | `hover` \\| `focus` \\| `click` \\| `contextMenu` \\| Array&lt;string> | `hover` | ✓ |\n| open | Whether the floating tooltip card is open or not. | boolean | false | × |\n| zIndex | Config `z-index` of Tooltip | number | - | × |\n| onOpenChange | Callback executed when visibility of the tooltip card is changed | (open: boolean) => void | - | × |\n\n## Note\n\nPlease ensure that the child node of `Popover` accepts `onMouseEnter`, `onMouseLeave`, `onFocus`, `onClick` events.\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Popover" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n> Các câu hỏi sau áp dụng cho Tooltip, Popconfirm, Popover.\n\n### Vì sao đôi khi ở strict mode xuất hiện cảnh báo `findDOMNode is deprecated`?\n\nDo cách `@rc-component/trigger` được viết. `@rc-component/trigger` yêu cầu phần tử con nhận ref, nếu không sẽ quay về dùng findDOMNode, nên phần tử con cần là thẻ HTML gốc. Nếu không phải, bạn cần dùng `React.forwardRef` để chuyển `ref` xuống thẻ HTML gốc.\n\n### Vì sao tooltip của component tự viết không mở?\n\nHãy đảm bảo phần tử con nhận các sự kiện `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus` và `onClick`. Nếu bạn tự viết component mà không khai báo rõ các sự kiện chuột và con trỏ này làm prop, tooltip sẽ không bao giờ hiện.\n\n### Vị trí hiển thị được tính thế nào?\n\nThẻ nổi theo cấu hình `placement` khi màn hình đủ chỗ, và lật sang phía đối diện khi không đủ chỗ (ví dụ `top` sang `bottom` hoặc `topLeft` sang `bottomLeft`). Các hướng đơn như `top` `bottom` `left` `right` sẽ tự dịch chuyển trong khung nhìn:\n\nKhi `placement` căn theo cạnh như `topLeft` `bottomRight`, thẻ nổi chỉ lật chứ không dịch chuyển.\n\n### Làm sao hỗ trợ thao tác bằng bàn phím?\n\nMặc định Tooltip và các component tương tự mở khi `hover` chứ không phải khi `focus`, nên không phản hồi sự kiện focus từ bàn phím. Muốn component hỗ trợ bàn phím, bạn có thể bật theo các cách sau:\n\n- **Bật cho một component**: đặt thuộc tính `trigger` có `focus`, ví dụ `trigger=\"focus\"` hoặc `trigger={['hover', 'focus']}`.\n- **Bật cho toàn ứng dụng**: dùng `ConfigProvider` để cấu hình chung, để mọi component liên quan trong ứng dụng mặc định mở khi được focus bằng bàn phím.\n\n" : "## FAQ\n\n> The following FAQ applies to Tooltip, Popconfirm, Popover components.\n\n### Why does the warning `findDOMNode is deprecated` sometimes appear in strict mode?\n\nThis is due to the implementation of `@rc-component/trigger`. `@rc-component/trigger` forces children to accept ref, otherwise it will fall back to findDOMNode, so children need to be native html tags. If not, you need to use `React.forwardRef` transparently passes `ref` to native html tags.\n\n### Why is the tooltip for my custom component not opening?\n\nPlease ensure that the child node to accept `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus`, and `onClick` events, If you create your own component and do not explicitly add these mouse and pointer events as props, the tooltip will never appear.\n\n### What's the placement logic?\n\nIt will follow `placement` config when screen has enough space. And flip when space is not enough (Such as `top` to `bottom` or `topLeft` to `bottomLeft`). Single direction such as `top` `bottom` `left` `right` will auto shift on the view:\n\nWhen `placement` is set to edge align such as `topLeft` `bottomRight`, it will only do flip but not do shift.\n\n### How to support keyboard accessibility?\n\nBy default, Tooltip and similar components trigger on `hover` rather than `focus`, so they will not respond to keyboard focus events. If you want the component to support keyboard accessibility, you can enable it in the following ways:\n\n- **Enable for a single component**: Set the `trigger` property to include `focus`, for example `trigger=\"focus\"` or `trigger={['hover', 'focus']}`.\n- **Enable globally**: Use `ConfigProvider` to set global configuration, so all relevant components across your application support keyboard focus trigger by default.\n\n", "```jsx\nimport { ConfigProvider, Tooltip, Button } from '@fabi/ui';\n\n// Single component\n<Tooltip trigger={['hover', 'focus']} title=\"Title\">\n  <Button>Button</Button>\n</Tooltip>\n\n// Global configuration\n<ConfigProvider\n  tooltip={{ trigger: ['hover', 'focus'] }}\n  popover={{ trigger: ['hover', 'focus'] }}\n  popconfirm={{ trigger: ['hover', 'focus'] }}\n>\n  <App />\n</ConfigProvider>\n```", vi ? "\n\nĐể xem thêm câu hỏi, vui lòng tham khảo Tooltip FAQ." : "\n\nFor more questions, please refer to Tooltip FAQ."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Popover",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Card nổi hiện ra khi nhấp/rê chuột vào một phần tử." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"title":"Title","content":"Content"},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"content":{"description":"Content of the card","table":{"type":{"summary":"ReactNode | () => ReactNode"}},"control":false},"title":{"description":"Title of the card","table":{"type":{"summary":"ReactNode | () => ReactNode"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <Popover {...args}><Button>Hover me</Button></Popover>,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Popover, 'Popover'], [Button, 'Button']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ cơ bản nhất. Kích thước của lớp nổi phụ thuộc vào vùng nội dung." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Three ways to trigger */
export const ThreeWaysToTrigger: Story = {
  name: "Three ways to trigger",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Kích hoạt bằng nhấp chuột, focus và rê chuột vào." },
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
      description: { story: "Có 12 tuỳ chọn `placement`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Arrow */
export const Arrow: Story = {
  name: "Arrow",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Ẩn mũi tên bằng `arrow`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Auto Shift */
export const AutoShift: Story = {
  name: "Auto Shift",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tự động điều chỉnh vị trí Popup và mũi tên khi Popover ở gần mép màn hình. Sẽ tràn ra ngoài màn hình khi vượt quá giới hạn." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Controlling the close of the dialog */
export const ControllingTheCloseOfTheDialog: Story = {
  name: "Controlling the close of the dialog",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng prop `open` để điều khiển việc hiển thị card." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Hover with click popover */
export const HoverWithClickPopover: Story = {
  name: "Hover with click popover",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ sau cho thấy cách tạo popover có thể vừa rê chuột vừa nhấp chuột." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Popover bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
