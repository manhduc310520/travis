// Docs page and examples: tooltip. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Tooltip, Button } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/smooth-transition"
import Demo1Source from "./demo/smooth-transition.tsx?raw"
import Demo2 from "./demo/placement"
import Demo2Source from "./demo/placement.tsx?raw"
import Demo3 from "./demo/arrow"
import Demo3Source from "./demo/arrow.tsx?raw"
import Demo4 from "./demo/shift"
import Demo4Source from "./demo/shift.tsx?raw"
import Demo5 from "./demo/force-align"
import Demo5Source from "./demo/force-align.tsx?raw"
import Demo6 from "./demo/colorful"
import Demo6Source from "./demo/colorful.tsx?raw"
import Demo7 from "./demo/disabled"
import Demo7Source from "./demo/disabled.tsx?raw"
import Demo8 from "./demo/wrap-custom-component"
import Demo8Source from "./demo/wrap-custom-component.tsx?raw"
import Demo9 from "./demo/style-class"
import Demo9Source from "./demo/style-class.tsx?raw"
import Demo10 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"title":{"description":"Văn bản hiển thị trong tooltip"},"color":{"description":"Màu nền. Khi dùng thuộc tính này, màu chữ bên trong sẽ tự thích ứng"},"classNames":{"description":"Class của Semantic DOM"},"styles":{"description":"Style của Semantic DOM"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hộp văn bản popup đơn giản." : "Simple text popup box."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Gợi ý hiện khi di chuột vào và ẩn khi di chuột ra. Tooltip không hỗ trợ văn bản phức tạp hoặc thao tác.\n- Để giải thích cho một `button/text/operation`. Thường dùng thay cho thuộc tính `title` của html.\n\n## Ví dụ" : "## When To Use\n\n- The tip is shown on mouse enter, and is hidden on mouse leave. The Tooltip doesn't support complex text or operations.\n- To provide an explanation of a `button/text/operation`. It's often used instead of the html `title` attribute.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="tooltip-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "The simplest usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-smooth-transition" title="Smooth Transition" of={SmoothTransition} code={Demo1Source}>
        <DocMarkdown>{vi ? "Cấu hình hiển thị duy nhất cho Tooltip qua [cấu hình chung của ConfigProvider](#configprovider---tooltipunique) để có hiệu ứng chuyển tiếp mượt, chỉ hiển thị một Tooltip tại một thời điểm." : "Configure Tooltip unique display through [ConfigProvider global configuration](#configprovider---tooltipunique) to achieve smooth transition effects with only one Tooltip displayed at a time."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-placement" title="Placement" of={Placement} code={Demo2Source}>
        <DocMarkdown>{vi ? "Có 12 vị trí đặt (placement) để lựa chọn." : "There are 12 placement options available."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-arrow" title="Arrow" of={Arrow} code={Demo3Source}>
        <DocMarkdown>{vi ? "Hỗ trợ hiện, ẩn hoặc giữ mũi tên ở giữa." : "Support show, hide or keep arrow in the center."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-shift" title="Auto Shift" of={AutoShift} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tự động điều chỉnh vị trí Popup và mũi tên khi Tooltip gần mép màn hình. Sẽ bị tràn ra ngoài màn hình khi vượt quá giới hạn." : "Auto adjust Popup and arrow position when Tooltip is close to the edge of the screen. Will be out of screen when exceed limitation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-force-align" title="Realign after layout changes" of={RealignAfterLayoutChanges} code={Demo5Source}>
      </DemoBox>
      <DemoBox id="tooltip-demo-colorful" title="Colorful Tooltip" of={ColorfulTooltip} code={Demo6Source}>
        <DocMarkdown>{vi ? "Chúng tôi có sẵn một loạt style Tooltip nhiều màu để dùng trong các tình huống khác nhau." : "We preset a series of colorful Tooltip styles for use in different situations."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-disabled" title="Disabled" of={Disabled} code={Demo7Source}>
        <DocMarkdown>{vi ? "Có thể vô hiệu hoá Tooltip bằng cách đặt `title={null}` hoặc `title=\"\"`." : "The Tooltip can be disabled by setting `title={null}` or `title=\"\"`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-wrap-custom-component" title="Wrap custom component" of={WrapCustomComponent} code={Demo8Source}>
        <DocMarkdown>{vi ? "Dùng với component tuỳ chỉnh." : "Use with a custom component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tooltip-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tooltip bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Tooltip by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| title | Văn bản hiển thị trong tooltip | ReactNode \\| () => ReactNode | - | × |\n| color | Màu nền. Khi dùng thuộc tính này, màu chữ bên trong sẽ tự thích ứng | string | - | × |\n| classNames | Class của Semantic DOM | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| styles | Style của Semantic DOM | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### API chung\n\n> Các API sau dùng chung cho Tooltip, Popconfirm, Popover.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| align | Cấu hình căn vị trí, xem [dom-align](https://github.com/yiminghe/dom-align) | object | - | × |\n| arrow | Đổi trạng thái hiển thị của mũi tên và việc mũi tên có trỏ vào giữa phần tử đích hay không. | boolean \\| { pointAtCenter: boolean } | true | ✓ |\n| autoAdjustOverflow | Tự động đổi vị trí popup khi popup tràn ra ngoài màn hình | boolean | true | × |\n| color | Màu nền | string | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Thẻ nổi có mở sẵn hay không | boolean | false | × |\n| destroyOnHidden | Có huỷ DOM khi đóng hay không | boolean | false | × |\n| fresh | Mặc định Tooltip giữ nguyên nội dung khi đã đóng. Bật thuộc tính này để nội dung luôn được cập nhật | boolean | false | × |\n| getPopupContainer | Phần tử DOM chứa thẻ nổi; mặc định tạo một phần tử `div` trong `body` | (triggerNode: HTMLElement) => HTMLElement | () => document.body | × |\n| mouseEnterDelay | Thời gian chờ (giây) trước khi thẻ nổi hiện ra khi rê chuột vào | number | 0.1 | ✓ |\n| mouseLeaveDelay | Thời gian chờ (giây) trước khi thẻ nổi ẩn đi khi rê chuột ra | number | 0.1 | ✓ |\n| placement | Vị trí của thẻ nổi so với phần tử đích, một trong các giá trị `top` `left` `right` `bottom` `topLeft` `topRight` `bottomLeft` `bottomRight` `leftTop` `leftBottom` `rightTop` `rightBottom` | string | `top` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Cách mở thẻ nổi. Truyền một mảng để dùng nhiều cách cùng lúc | `hover` \\| `focus` \\| `click` \\| `contextMenu` \\| Array&lt;string> | `hover` | ✓ |\n| open | Thẻ nổi có đang mở hay không. | boolean | false | × |\n| zIndex | Cấu hình `z-index` của Tooltip | number | - | × |\n| onOpenChange | Callback khi thẻ nổi được mở hoặc đóng | (open: boolean) => void | - | × |\n\n### ConfigProvider - tooltip.unique\n\nBạn có thể cấu hình hiển thị duy nhất chung cho Tooltip qua ConfigProvider. Khi `unique` được đặt là `true`, chỉ một Tooltip dưới ConfigProvider được hiển thị cùng lúc, mang lại trải nghiệm tốt hơn và hiệu ứng chuyển tiếp mượt.\n\nLưu ý: Sau khi cấu hình, các thuộc tính như `getContainer`, `arrow` v.v. sẽ bị bỏ qua.\n\n" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| title | The text shown in the tooltip | ReactNode \\| () => ReactNode | - | × |\n| color | The background color. After using this attribute, the internal text color will adapt automatically | string | - | × |\n| classNames | Semantic DOM class | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| styles | Semantic DOM style | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Common API\n\n> The following APIs are shared by Tooltip, Popconfirm, Popover.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| align | Please refer to the settings [dom-align](https://github.com/yiminghe/dom-align) | object | - | × |\n| arrow | Change arrow's visible state and change whether the arrow is pointed at the center of target. | boolean \\| { pointAtCenter: boolean } | true | ✓ |\n| autoAdjustOverflow | Whether to adjust popup placement automatically when popup is off screen | boolean | true | × |\n| color | The background color | string | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Whether the floating tooltip card is open by default | boolean | false | × |\n| destroyOnHidden | Whether destroy dom when close | boolean | false | × |\n| fresh | Tooltip will cache content when it is closed by default. Setting this property will always keep updating | boolean | false | × |\n| getPopupContainer | The DOM container of the tip, the default behavior is to create a `div` element in `body` | (triggerNode: HTMLElement) => HTMLElement | () => document.body | × |\n| mouseEnterDelay | Delay in seconds, before tooltip is shown on mouse enter | number | 0.1 | ✓ |\n| mouseLeaveDelay | Delay in seconds, before tooltip is hidden on mouse leave | number | 0.1 | ✓ |\n| placement | The position of the tooltip relative to the target, which can be one of `top` `left` `right` `bottom` `topLeft` `topRight` `bottomLeft` `bottomRight` `leftTop` `leftBottom` `rightTop` `rightBottom` | string | `top` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Tooltip trigger mode. Could be multiple by passing an array | `hover` \\| `focus` \\| `click` \\| `contextMenu` \\| Array&lt;string> | `hover` | ✓ |\n| open | Whether the floating tooltip card is open or not. | boolean | false | × |\n| zIndex | Config `z-index` of Tooltip | number | - | × |\n| onOpenChange | Callback executed when visibility of the tooltip card is changed | (open: boolean) => void | - | × |\n\n### ConfigProvider - tooltip.unique\n\nYou can configure global unique display for Tooltip through ConfigProvider. When `unique` is set to `true`, only one Tooltip under the ConfigProvider will be displayed at the same time, providing better user experience and smooth transition effects.\n\nNote: After configuration, properties like `getContainer`, `arrow` etc. will be ignored.\n\n", "```tsx\nimport { Button, ConfigProvider, Space, Tooltip } from '@fabi/ui';\n\nexport default () => (\n  <ConfigProvider\n    tooltip={{\n      unique: true,\n    }}\n  >\n    <Space>\n      <Tooltip title=\"First tooltip\">\n        <Button>Button 1</Button>\n      </Tooltip>\n      <Tooltip title=\"Second tooltip\">\n        <Button>Button 2</Button>\n      </Tooltip>\n    </Space>\n  </ConfigProvider>\n);\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo10 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Tooltip" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Tại sao HOC đôi khi không hoạt động?\n\nHãy đảm bảo các phần tử con của `Tooltip` nhận được các sự kiện `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus`, `onClick`.\n\nXem thêm\n\n### Tại sao Tooltip không cập nhật nội dung khi đang đóng?\n\nTooltip sẽ lưu cache nội dung khi đóng để tránh nhấp nháy khi nội dung được cập nhật:\n\n" : "## FAQ\n\n### Why doesn't HOC work sometimes?\n\nPlease ensure that the child elements of `Tooltip` can accept `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus`, `onClick` events.\n\nPlease refer to\n\n### Why Tooltip not update content when close?\n\nTooltip will cache content when it is closed to avoid flicker when content is updated:\n\n", "```jsx\n// `title` will not blink when `user` is empty\n<Tooltip open={user} title={user?.name} />\n```", vi ? "\n\n<div>\n\n</div>\n\nNếu cần cập nhật nội dung khi đang đóng, bạn có thể đặt thuộc tính `fresh`:\n\n" : "\n\n<div>\n\n</div>\n\nIf need update content when close, you can set `fresh` property:\n\n", "```jsx\n<Tooltip open={user} title={user?.name} fresh />\n```", vi ? "\n\n<div>\n\n</div>\n\n### Tại sao Tooltip không căn chỉnh lại sau khi layout thay đổi?\n\nMặc định Tooltip không liên tục theo dõi mọi thay đổi layout bên ngoài, để tránh tốn thêm chi phí cho mỗi Tooltip đang mở. Khi việc tải dữ liệu bất đồng bộ, làm mới danh sách hoặc mở rộng/thu gọn các vùng làm thay đổi vị trí của phần tử kích hoạt, hãy lấy `TooltipRef` qua `ref` và gọi `forceAlign` sau khi layout được cập nhật. Xem demo “Căn chỉnh lại sau khi layout thay đổi” ở trên để có ví dụ đầy đủ.\n\n---\n\n> Các câu hỏi sau áp dụng cho Tooltip, Popconfirm, Popover.\n\n### Vì sao đôi khi ở strict mode xuất hiện cảnh báo `findDOMNode is deprecated`?\n\nDo cách `@rc-component/trigger` được viết. `@rc-component/trigger` yêu cầu phần tử con nhận ref, nếu không sẽ quay về dùng findDOMNode, nên phần tử con cần là thẻ HTML gốc. Nếu không phải, bạn cần dùng `React.forwardRef` để chuyển `ref` xuống thẻ HTML gốc.\n\n### Vì sao tooltip của component tự viết không mở?\n\nHãy đảm bảo phần tử con nhận các sự kiện `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus` và `onClick`. Nếu bạn tự viết component mà không khai báo rõ các sự kiện chuột và con trỏ này làm prop, tooltip sẽ không bao giờ hiện.\n\n### Vị trí hiển thị được tính thế nào?\n\nThẻ nổi theo cấu hình `placement` khi màn hình đủ chỗ, và lật sang phía đối diện khi không đủ chỗ (ví dụ `top` sang `bottom` hoặc `topLeft` sang `bottomLeft`). Các hướng đơn như `top` `bottom` `left` `right` sẽ tự dịch chuyển trong khung nhìn:\n\nKhi `placement` căn theo cạnh như `topLeft` `bottomRight`, thẻ nổi chỉ lật chứ không dịch chuyển.\n\n### Làm sao hỗ trợ thao tác bằng bàn phím?\n\nMặc định Tooltip và các component tương tự mở khi `hover` chứ không phải khi `focus`, nên không phản hồi sự kiện focus từ bàn phím. Muốn component hỗ trợ bàn phím, bạn có thể bật theo các cách sau:\n\n- **Bật cho một component**: đặt thuộc tính `trigger` có `focus`, ví dụ `trigger=\"focus\"` hoặc `trigger={['hover', 'focus']}`.\n- **Bật cho toàn ứng dụng**: dùng `ConfigProvider` để cấu hình chung, để mọi component liên quan trong ứng dụng mặc định mở khi được focus bằng bàn phím.\n\n" : "\n\n<div>\n\n</div>\n\n### Why doesn't Tooltip realign after a layout change?\n\nTooltip does not continuously monitor all external layout changes by default, avoiding extra overhead for every open Tooltip. When async data loading, list refreshes, or expanding and collapsing regions changes the trigger element's position, get the `TooltipRef` through `ref` and call `forceAlign` after the layout update. See the “Realign after layout changes” demo above for a complete example.\n\n---\n\n> The following FAQ applies to Tooltip, Popconfirm, Popover components.\n\n### Why does the warning `findDOMNode is deprecated` sometimes appear in strict mode?\n\nThis is due to the implementation of `@rc-component/trigger`. `@rc-component/trigger` forces children to accept ref, otherwise it will fall back to findDOMNode, so children need to be native html tags. If not, you need to use `React.forwardRef` transparently passes `ref` to native html tags.\n\n### Why is the tooltip for my custom component not opening?\n\nPlease ensure that the child node to accept `onMouseEnter`, `onMouseLeave`, `onPointerEnter`, `onPointerLeave`, `onFocus`, and `onClick` events, If you create your own component and do not explicitly add these mouse and pointer events as props, the tooltip will never appear.\n\n### What's the placement logic?\n\nIt will follow `placement` config when screen has enough space. And flip when space is not enough (Such as `top` to `bottom` or `topLeft` to `bottomLeft`). Single direction such as `top` `bottom` `left` `right` will auto shift on the view:\n\nWhen `placement` is set to edge align such as `topLeft` `bottomRight`, it will only do flip but not do shift.\n\n### How to support keyboard accessibility?\n\nBy default, Tooltip and similar components trigger on `hover` rather than `focus`, so they will not respond to keyboard focus events. If you want the component to support keyboard accessibility, you can enable it in the following ways:\n\n- **Enable for a single component**: Set the `trigger` property to include `focus`, for example `trigger=\"focus\"` or `trigger={['hover', 'focus']}`.\n- **Enable globally**: Use `ConfigProvider` to set global configuration, so all relevant components across your application support keyboard focus trigger by default.\n\n", "```jsx\nimport { ConfigProvider, Tooltip, Button } from '@fabi/ui';\n\n// Single component\n<Tooltip trigger={['hover', 'focus']} title=\"Title\">\n  <Button>Button</Button>\n</Tooltip>\n\n// Global configuration\n<ConfigProvider\n  tooltip={{ trigger: ['hover', 'focus'] }}\n  popover={{ trigger: ['hover', 'focus'] }}\n  popconfirm={{ trigger: ['hover', 'focus'] }}\n>\n  <App />\n</ConfigProvider>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Tooltip",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hộp văn bản popup đơn giản." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"title":"Tooltip text"},
  argTypes: {"title":{"description":"The text shown in the tooltip","table":{"type":{"summary":"ReactNode | () => ReactNode"}},"control":false},"color":{"description":"The background color. After using this attribute, the internal text color will adapt automatically","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"classNames":{"description":"Semantic DOM class","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"styles":{"description":"Semantic DOM style","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <Tooltip {...args}><Button>Hover me</Button></Tooltip>,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Tooltip, 'Tooltip'], [Button, 'Button']]).get(el.type) ?? 'Component'),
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
      description: { story: "Cách dùng đơn giản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Smooth Transition */
export const SmoothTransition: Story = {
  name: "Smooth Transition",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình hiển thị duy nhất cho Tooltip qua [cấu hình chung của ConfigProvider](#configprovider---tooltipunique) để có hiệu ứng chuyển tiếp mượt, chỉ hiển thị một Tooltip tại một thời điểm." },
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
      description: { story: "Có 12 vị trí đặt (placement) để lựa chọn." },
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
      description: { story: "Hỗ trợ hiện, ẩn hoặc giữ mũi tên ở giữa." },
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
      description: { story: "Tự động điều chỉnh vị trí Popup và mũi tên khi Tooltip gần mép màn hình. Sẽ bị tràn ra ngoài màn hình khi vượt quá giới hạn." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Realign after layout changes */
export const RealignAfterLayoutChanges: Story = {
  name: "Realign after layout changes",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "" },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Colorful Tooltip */
export const ColorfulTooltip: Story = {
  name: "Colorful Tooltip",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Chúng tôi có sẵn một loạt style Tooltip nhiều màu để dùng trong các tình huống khác nhau." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Có thể vô hiệu hoá Tooltip bằng cách đặt `title={null}` hoặc `title=\"\"`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Wrap custom component */
export const WrapCustomComponent: Story = {
  name: "Wrap custom component",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Dùng với component tuỳ chỉnh." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tooltip bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}
