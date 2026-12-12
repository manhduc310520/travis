// Docs page and examples: segmented. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Segmented } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/vertical"
import Demo1Source from "./demo/vertical.tsx?raw"
import Demo2 from "./demo/block"
import Demo2Source from "./demo/block.tsx?raw"
import Demo3 from "./demo/shape"
import Demo3Source from "./demo/shape.tsx?raw"
import Demo4 from "./demo/disabled"
import Demo4Source from "./demo/disabled.tsx?raw"
import Demo5 from "./demo/controlled"
import Demo5Source from "./demo/controlled.tsx?raw"
import Demo6 from "./demo/custom"
import Demo6Source from "./demo/custom.tsx?raw"
import Demo7 from "./demo/dynamic"
import Demo7Source from "./demo/dynamic.tsx?raw"
import Demo8 from "./demo/size"
import Demo8Source from "./demo/size.tsx?raw"
import Demo9 from "./demo/with-icon"
import Demo9Source from "./demo/with-icon.tsx?raw"
import Demo10 from "./demo/icon-only"
import Demo10Source from "./demo/icon-only.tsx?raw"
import Demo11 from "./demo/with-name"
import Demo11Source from "./demo/with-name.tsx?raw"
import Demo12 from "./demo/style-class"
import Demo12Source from "./demo/style-class.tsx?raw"
import Demo13 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"block":{"description":"Tuỳ chọn để vừa với chiều rộng của phần tử cha"},"classNames":{"description":"Tuỳ biến class cho từng cấu trúc semantic bên trong component Segmented. Hỗ trợ object hoặc hàm."},"defaultValue":{"description":"Giá trị được chọn mặc định","defaultValue":"Giá trị của mục đầu tiên trong options"},"disabled":{"description":"Vô hiệu hoá tất cả các segment"},"onChange":{"description":"Hàm callback được kích hoạt khi trạng thái thay đổi"},"options":{"description":"Đặt các mục con có thể chọn"},"orientation":{"description":"Hướng hiển thị"},"size":{"description":"Kích thước của Segmented."},"styles":{"description":"Tuỳ biến style inline cho từng cấu trúc semantic bên trong component Segmented. Hỗ trợ object hoặc hàm."},"vertical":{"description":"Hướng hiển thị. Khi tồn tại cùng lúc với `orientation`, `orientation` được ưu tiên"},"value":{"description":"Giá trị đang được chọn"},"shape":{"description":"Hình dạng của Segmented"},"name":{"description":"Thuộc tính `name` của tất cả các phần tử con `input[type=\"radio\"]`. Nếu không đặt, sẽ dùng tên được sinh ngẫu nhiên"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị nhiều tuỳ chọn và cho phép người dùng chọn một tuỳ chọn duy nhất." : "Display multiple options and allow users to select a single option."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi hiển thị nhiều tuỳ chọn và người dùng có thể chọn một tuỳ chọn duy nhất;\n- Khi đổi tuỳ chọn đang chọn, nội dung của vùng liên kết thay đổi theo.\n\n## Ví dụ" : "## When To Use\n\n- When displaying multiple options and user can select a single option;\n- When switching the selected option, the content of the associated area changes.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="segmented-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất." : "The most basic usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-vertical" title="Vertical Direction" of={VerticalDirection} code={Demo1Source}>
        <DocMarkdown>{vi ? "Hiển thị theo chiều dọc." : "Make it vertical."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-block" title="Block Segmented" of={BlockSegmented} code={Demo2Source}>
        <DocMarkdown>{vi ? "Thuộc tính `block` sẽ làm `Segmented` vừa với chiều rộng của phần tử cha." : "`block` property will make the `Segmented` fit to its parent width."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-shape" title="Round shape" of={RoundShape} code={Demo3Source}>
        <DocMarkdown>{vi ? "Segmented dạng bo tròn." : "Round shape of Segmented."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-disabled" title="Disabled" of={Disabled} code={Demo4Source}>
        <DocMarkdown>{vi ? "Segmented bị vô hiệu hoá." : "Disabled Segmented."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-controlled" title="Controlled mode" of={ControlledMode} code={Demo5Source}>
        <DocMarkdown>{vi ? "Segmented ở chế độ controlled." : "Controlled Segmented."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-custom" title="Custom Render" of={CustomRender} code={Demo6Source}>
        <DocMarkdown>{vi ? "Tuỳ biến từng mục của Segmented." : "Custom each Segmented Item."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-dynamic" title="Dynamic" of={Dynamic} code={Demo7Source}>
        <DocMarkdown>{vi ? "Tải `options` một cách động." : "Load `options` dynamically."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-size" title="Three sizes of Segmented" of={ThreeSizesOfSegmented} code={Demo8Source}>
        <DocMarkdown>{vi ? "Component Segmented có ba kích thước: `large` (40px), `medium` (32px) và `small` (24px)." : "There are three sizes of a Segmented component: `large` (40px), `medium` (32px), and `small` (24px)."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-with-icon" title="With Icon" of={WithIcon} code={Demo9Source}>
        <DocMarkdown>{vi ? "Đặt `icon` cho mục của Segmented. `icon` cũng nhận một phần tử `<svg>` trần từ thư viện icon bên thứ ba, và nó vẫn được căn giữa theo chiều dọc với label." : "Set `icon` for Segmented Item. `icon` also accepts a bare `<svg>` element from a third-party icon library, which stays vertically centred with the label."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-icon-only" title="With Icon only" of={WithIconOnly} code={Demo10Source}>
        <DocMarkdown>{vi ? "Đặt `icon` mà không có `label` cho mục của Segmented." : "Set `icon` without `label` for Segmented Item."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-with-name" title="With name" of={WithName} code={Demo11Source}>
        <DocMarkdown>{vi ? "Truyền thuộc tính `name` cho tất cả `input[type=\"radio\"]` trong cùng một Segmented. Thường dùng để trình duyệt xem Segmented của bạn như một \"nhóm\" thực sự và giữ hành vi mặc định. Ví dụ: dùng phím mũi tên trái/phải trên bàn phím để đổi lựa chọn trong cùng một Segmented." : "Passing the `name` property to all `input[type=\"radio\"]` that are in the same Segmented. It is usually used to let the browser see your Segmented as a real \"group\" and keep the default behavior. For example, using left/right keyboard arrow to change your selection that in the same Segmented."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="segmented-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo12Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Segmented bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of the Segmented by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Segmented\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| block | Tuỳ chọn để vừa với chiều rộng của phần tử cha | boolean | false | × |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component Segmented. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Giá trị được chọn mặc định | string \\| number | Giá trị của mục đầu tiên trong `options` | × |\n| disabled | Vô hiệu hoá tất cả các segment | boolean | false | × |\n| onChange | Hàm callback được kích hoạt khi trạng thái thay đổi | function(value: string \\| number) |  | × |\n| options | Đặt các mục con có thể chọn | string\\[] \\| number\\[] \\| SegmentedItemType\\[] | [] | × |\n| orientation | Hướng hiển thị | `horizontal` \\| `vertical` | `horizontal` | × |\n| size | Kích thước của Segmented. | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component Segmented. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| vertical | Hướng hiển thị. Khi tồn tại cùng lúc với `orientation`, `orientation` được ưu tiên | boolean | `false` | × |\n| value | Giá trị đang được chọn | string \\| number |  | × |\n| shape | Hình dạng của Segmented | `default` \\| `round` | `default` | × |\n| name | Thuộc tính `name` của tất cả các phần tử con `input[type=\"radio\"]`. Nếu không đặt, sẽ dùng tên được sinh ngẫu nhiên | string |  | × |\n\n### SegmentedItemType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| disabled | Trạng thái vô hiệu hoá của mục segmented | boolean | false |\n| className | CSS class bổ sung | string | - |\n| icon | Icon hiển thị cho mục Segmented | ReactNode | - |\n| label | Chữ hiển thị cho mục Segmented | ReactNode | - |\n| tooltip | tooltip cho mục Segmented | string \\| TooltipProps | - |\n| value | Giá trị của mục Segmented | string \\| number | - |\n\n## Semantic DOM" : "## API\n\n### Segmented\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| block | Option to fit width to its parent\\'s width | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the Segmented component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Default selected value | string \\| number | Value of first item in `options` | × |\n| disabled | Disable all segments | boolean | false | × |\n| onChange | The callback function that is triggered when the state changes | function(value: string \\| number) |  | × |\n| options | Set children optional | string\\[] \\| number\\[] \\| SegmentedItemType\\[] | [] | × |\n| orientation | Orientation | `horizontal` \\| `vertical` | `horizontal` | × |\n| size | The size of the Segmented. | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the Segmented component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| vertical | Orientation. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | `false` | × |\n| value | Currently selected value | string \\| number |  | × |\n| shape | shape of Segmented | `default` \\| `round` | `default` | × |\n| name | The `name` property of all `input[type=\"radio\"]` children. if not set, it will fallback to a randomly generated name | string |  | × |\n\n### SegmentedItemType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| disabled | Disabled state of segmented item | boolean | false |\n| className | The additional css class | string | - |\n| icon | Display icon for Segmented item | ReactNode | - |\n| label | Display text for Segmented item | ReactNode | - |\n| tooltip | tooltip for Segmented item | string \\| TooltipProps | - |\n| value | Value for Segmented item | string \\| number | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Segmented" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Segmented",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị nhiều tuỳ chọn và cho phép người dùng chọn một tuỳ chọn duy nhất." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"options":["Daily","Weekly","Monthly"]},
  argTypes: {"block":{"description":"Option to fit width to its parent\\'s width","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the Segmented component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"defaultValue":{"description":"Default selected value","table":{"type":{"summary":"string | number"},"defaultValue":{"summary":"Value of first item in options"}},"control":false},"disabled":{"description":"Disable all segments","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"onChange":{"description":"The callback function that is triggered when the state changes","table":{"type":{"summary":"function(value: string | number)"}},"action":"onChange"},"options":{"description":"Set children optional","table":{"type":{"summary":"string[] | number[] | SegmentedItemType[]"},"defaultValue":{"summary":"[]"}},"control":{"type":"object"}},"orientation":{"description":"Orientation","table":{"type":{"summary":"horizontal | vertical"},"defaultValue":{"summary":"horizontal"}},"control":{"type":"select"},"options":["horizontal","vertical"]},"size":{"description":"The size of the Segmented.","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the Segmented component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false},"vertical":{"description":"Orientation. Simultaneously existing with `orientation`, `orientation` takes priority","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"value":{"description":"Currently selected value","table":{"type":{"summary":"string | number"}},"control":false},"shape":{"description":"shape of Segmented","table":{"type":{"summary":"default | round"},"defaultValue":{"summary":"default"}},"control":{"type":"select"},"options":["default","round"]},"name":{"description":"The `name` property of all `input[type=\"radio\"]` children. if not set, it will fallback to a randomly generated name","table":{"type":{"summary":"string"}},"control":{"type":"text"}}},
  render: (args) => <Segmented {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Segmented, 'Segmented']]).get(el.type) ?? 'Component'),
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
      description: { story: "Cách dùng cơ bản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Vertical Direction */
export const VerticalDirection: Story = {
  name: "Vertical Direction",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị theo chiều dọc." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Block Segmented */
export const BlockSegmented: Story = {
  name: "Block Segmented",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Thuộc tính `block` sẽ làm `Segmented` vừa với chiều rộng của phần tử cha." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Round shape */
export const RoundShape: Story = {
  name: "Round shape",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Segmented dạng bo tròn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Segmented bị vô hiệu hoá." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Controlled mode */
export const ControlledMode: Story = {
  name: "Controlled mode",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Segmented ở chế độ controlled." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom Render */
export const CustomRender: Story = {
  name: "Custom Render",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ biến từng mục của Segmented." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Dynamic */
export const Dynamic: Story = {
  name: "Dynamic",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Tải `options` một cách động." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Three sizes of Segmented */
export const ThreeSizesOfSegmented: Story = {
  name: "Three sizes of Segmented",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Component Segmented có ba kích thước: `large` (40px), `medium` (32px) và `small` (24px)." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** With Icon */
export const WithIcon: Story = {
  name: "With Icon",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Đặt `icon` cho mục của Segmented. `icon` cũng nhận một phần tử `<svg>` trần từ thư viện icon bên thứ ba, và nó vẫn được căn giữa theo chiều dọc với label." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** With Icon only */
export const WithIconOnly: Story = {
  name: "With Icon only",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Đặt `icon` mà không có `label` cho mục của Segmented." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** With name */
export const WithName: Story = {
  name: "With name",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Truyền thuộc tính `name` cho tất cả `input[type=\"radio\"]` trong cùng một Segmented. Thường dùng để trình duyệt xem Segmented của bạn như một \"nhóm\" thực sự và giữ hành vi mặc định. Ví dụ: dùng phím mũi tên trái/phải trên bàn phím để đổi lựa chọn trong cùng một Segmented." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Segmented bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
