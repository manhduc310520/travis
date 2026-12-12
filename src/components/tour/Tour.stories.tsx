// Docs page and examples: tour. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/non-modal"
import Demo1Source from "./demo/non-modal.tsx?raw"
import Demo2 from "./demo/placement"
import Demo2Source from "./demo/placement.tsx?raw"
import Demo3 from "./demo/mask"
import Demo3Source from "./demo/mask.tsx?raw"
import Demo4 from "./demo/indicator"
import Demo4Source from "./demo/indicator.tsx?raw"
import Demo5 from "./demo/actions-render"
import Demo5Source from "./demo/actions-render.tsx?raw"
import Demo6 from "./demo/gap"
import Demo6Source from "./demo/gap.tsx?raw"
import Demo7 from "./demo/style-class"
import Demo7Source from "./demo/style-class.tsx?raw"
import Demo8 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Component popup dùng để hướng dẫn người dùng làm quen với sản phẩm." : "A popup component for guiding users through a product."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nDùng khi bạn muốn hướng dẫn người dùng đi qua các tính năng của sản phẩm.\n\n## Ví dụ" : "## When To Use\n\nUse when you want to guide users through a product.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="tour-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất." : "The most basic usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-non-modal" title="Non-modal" of={NonModal} code={Demo1Source}>
        <DocMarkdown>{vi ? "Dùng `mask={false}` để Tour không ở dạng modal. Đồng thời nên dùng cùng `type=\"primary\"` để nhấn mạnh chính phần hướng dẫn." : "Use `mask={false}` to make Tour non-modal. At the meantime it is recommended to use with `type=\"primary\"` to emphasize the guide itself."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-placement" title="Placement" of={Placement} code={Demo2Source}>
        <DocMarkdown>{vi ? "Thay đổi vị trí của thẻ hướng dẫn so với phần tử đích, có 12 vị trí. Khi `target={null}`, thẻ hướng dẫn sẽ hiển thị ở giữa." : "Change the placement of the guide relative to the target, there are 12 placements available. When `target={null}` the guide will show in the center."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-mask" title="Custom mask style" of={CustomMaskStyle} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh style của mask." : "Custom mask style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-indicator" title="Custom indicator" of={CustomIndicator} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh indicator." : "Custom indicator."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-actions-render" title="Custom action" of={CustomAction} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh action." : "Custom action."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-gap" title="Custom highlighted area style" of={CustomHighlightedAreaStyle} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng `gap` để điều khiển bán kính của vùng được làm nổi bật và khoảng lệch giữa vùng đó với phần tử." : "Using `gap` to control the radius of highlight area and the offset between highlight area and the element."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tour-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tour bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Tour by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Tour\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| arrow | Có hiển thị mũi tên hay không, bao gồm cấu hình mũi tên có trỏ vào giữa phần tử hay không | `boolean` \\| `{ pointAtCenter: boolean }` | `true` | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closeIcon | Tuỳ chỉnh icon đóng | `React.ReactNode` | `true` | ✓ |\n| disabledInteraction | Vô hiệu hoá tương tác trên vùng được làm nổi bật. | `boolean` | `false` | × |\n| gap | Điều khiển bán kính của vùng được làm nổi bật và khoảng lệch giữa vùng đó với phần tử. | `{ offset?: number \\| [number, number]; radius?: number }` | `{ offset?: 6 ; radius?: 2 }` | × |\n| keyboard | Có bật phím tắt hay không | boolean | true | × |\n| placement | Vị trí của thẻ hướng dẫn so với phần tử đích | `center` \\| `left` \\| `leftTop` \\| `leftBottom` \\| `right` \\| `rightTop` \\| `rightBottom` \\| `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | `bottom` | × |\n| onClose | Hàm callback khi đóng | `Function` | - | × |\n| onFinish | Hàm callback khi tour kết thúc | `Function` | - | × |\n| mask | Có bật mask hay không, thay đổi style và màu nền của mask bằng cách truyền props tuỳ chỉnh | `boolean \\| { style?: React.CSSProperties; color?: string; }` | `true` | × |\n| type | Kiểu, ảnh hưởng đến màu nền và màu chữ | `default` \\| `primary` | `default` | × |\n| open | Mở tour | `boolean` | - | × |\n| onChange | Hàm callback khi bước thay đổi. Current là bước trước đó | `(current: number) => void` | - | × |\n| current | Bước hiện tại | `number` | - | × |\n| scrollIntoViewOptions | Hỗ trợ truyền tuỳ chọn scrollIntoView tuỳ chỉnh | `boolean \\| ScrollIntoViewOptions` | `true` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| indicatorsRender | Tuỳ chỉnh indicator | `(current: number, total: number) => ReactNode` | - | × |\n| actionsRender | Tuỳ chỉnh action | `(originNode: ReactNode, info: { current: number, total: number }) => ReactNode` | - | × |\n| zIndex | zIndex của Tour | number | 1001 | × |\n| getPopupContainer | Đặt node render cho lớp nổi của Tour | `(node: HTMLElement) => HTMLElement` | body | × |\n\n### TourStep\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| target | Lấy phần tử mà thẻ hướng dẫn trỏ tới. Để trống thì hiển thị ở giữa màn hình | `() => HTMLElement` \\| `HTMLElement` | - |\n| arrow | Có hiển thị mũi tên hay không, bao gồm cấu hình mũi tên có trỏ vào giữa phần tử hay không | `boolean` \\| `{ pointAtCenter: boolean}` | `true` |\n| closeIcon | Tuỳ chỉnh icon đóng | `React.ReactNode` | `true` |\n| cover | Ảnh hoặc video được hiển thị | `ReactNode` | - |\n| title | Tiêu đề | `ReactNode` | - |\n| description | Mô tả | `ReactNode` | - |\n| placement | Vị trí của thẻ hướng dẫn so với phần tử đích | `center` \\| `left` \\| `leftTop` \\| `leftBottom` \\| `right` \\| `rightTop` \\| `rightBottom` \\| `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | `bottom` |\n| onClose | Hàm callback khi đóng | `Function` | - |\n| mask | Có bật mask hay không, thay đổi style và màu nền của mask bằng cách truyền props tuỳ chỉnh, mặc định theo thuộc tính `mask` của Tour | `boolean \\| { style?: React.CSSProperties; color?: string; }` | `true` |\n| type | Kiểu, ảnh hưởng đến màu nền và màu chữ | `default` \\| `primary` | `default` |\n| nextButtonProps | Thuộc tính của nút Next | `{ children: ReactNode; onClick: Function }` | - |\n| prevButtonProps | Thuộc tính của nút Previous | `{ children: ReactNode; onClick: Function }` | - |\n| scrollIntoViewOptions | Hỗ trợ truyền tuỳ chọn scrollIntoView tuỳ chỉnh, mặc định theo thuộc tính `scrollIntoViewOptions` của Tour | `boolean \\| ScrollIntoViewOptions` | `true` |\n\n## Semantic DOM" : "## API\n\n### Tour\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| arrow | Whether to show the arrow, including the configuration whether to point to the center of the element | `boolean` \\| `{ pointAtCenter: boolean }` | `true` | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| closeIcon | Customize close icon | `React.ReactNode` | `true` | ✓ |\n| disabledInteraction | Disable interaction on highlighted area. | `boolean` | `false` | × |\n| gap | Control the radius of the highlighted area and the offset between highlighted area and the element. | `{ offset?: number \\| [number, number]; radius?: number }` | `{ offset?: 6 ; radius?: 2 }` | × |\n| keyboard | Whether to enable keyboard shortcuts | boolean | true | × |\n| placement | Position of the guide card relative to the target element | `center` \\| `left` \\| `leftTop` \\| `leftBottom` \\| `right` \\| `rightTop` \\| `rightBottom` \\| `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | `bottom` | × |\n| onClose | Callback function on shutdown | `Function` | - | × |\n| onFinish | Callback when the tour is finished | `Function` | - | × |\n| mask | Whether to enable masking, change mask style and fill color by pass custom props | `boolean \\| { style?: React.CSSProperties; color?: string; }` | `true` | × |\n| type | Type, affects the background color and text color | `default` \\| `primary` | `default` | × |\n| open | Open tour | `boolean` | - | × |\n| onChange | Callback when the step changes. Current is the previous step | `(current: number) => void` | - | × |\n| current | What is the current step | `number` | - | × |\n| scrollIntoViewOptions | support pass custom scrollIntoView options | `boolean \\| ScrollIntoViewOptions` | `true` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| indicatorsRender | custom indicator | `(current: number, total: number) => ReactNode` | - | × |\n| actionsRender | custom action | `(originNode: ReactNode, info: { current: number, total: number }) => ReactNode` | - | × |\n| zIndex | Tour's zIndex | number | 1001 | × |\n| getPopupContainer | Set the rendering node of Tour floating layer | `(node: HTMLElement) => HTMLElement` | body | × |\n\n### TourStep\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| target | Get the element the guide card points to. Empty makes it show in center of screen | `() => HTMLElement` \\| `HTMLElement` | - |\n| arrow | Whether to show the arrow, including the configuration whether to point to the center of the element | `boolean` \\| `{ pointAtCenter: boolean}` | `true` |\n| closeIcon | Customize close icon | `React.ReactNode` | `true` |\n| cover | Displayed pictures or videos | `ReactNode` | - |\n| title | title | `ReactNode` | - |\n| description | description | `ReactNode` | - |\n| placement | Position of the guide card relative to the target element | `center` \\| `left` \\| `leftTop` \\| `leftBottom` \\| `right` \\| `rightTop` \\| `rightBottom` \\| `top` \\| `topLeft` \\| `topRight` \\| `bottom` \\| `bottomLeft` \\| `bottomRight` | `bottom` |\n| onClose | Callback function on shutdown | `Function` | - |\n| mask | Whether to enable masking, change mask style and fill color by pass custom props, the default follows the `mask` property of Tour | `boolean \\| { style?: React.CSSProperties; color?: string; }` | `true` |\n| type | Type, affects the background color and text color | `default` \\| `primary` | `default` |\n| nextButtonProps | Properties of the Next button | `{ children: ReactNode; onClick: Function }` | - |\n| prevButtonProps | Properties of the previous button | `{ children: ReactNode; onClick: Function }` | - |\n| scrollIntoViewOptions | support pass custom scrollIntoView options, the default follows the `scrollIntoViewOptions` property of Tour | `boolean \\| ScrollIntoViewOptions` | `true` |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Tour" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Tour",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Component popup dùng để hướng dẫn người dùng làm quen với sản phẩm." } },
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
      description: { story: "Cách dùng cơ bản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Non-modal */
export const NonModal: Story = {
  name: "Non-modal",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Dùng `mask={false}` để Tour không ở dạng modal. Đồng thời nên dùng cùng `type=\"primary\"` để nhấn mạnh chính phần hướng dẫn." },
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
      description: { story: "Thay đổi vị trí của thẻ hướng dẫn so với phần tử đích, có 12 vị trí. Khi `target={null}`, thẻ hướng dẫn sẽ hiển thị ở giữa." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Custom mask style */
export const CustomMaskStyle: Story = {
  name: "Custom mask style",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh style của mask." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom indicator */
export const CustomIndicator: Story = {
  name: "Custom indicator",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh indicator." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom action */
export const CustomAction: Story = {
  name: "Custom action",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh action." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom highlighted area style */
export const CustomHighlightedAreaStyle: Story = {
  name: "Custom highlighted area style",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng `gap` để điều khiển bán kính của vùng được làm nổi bật và khoảng lệch giữa vùng đó với phần tử." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tour bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
