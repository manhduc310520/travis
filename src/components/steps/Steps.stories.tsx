// Docs page and examples: steps. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Steps } from '@fabi/ui'
import Demo0 from "./demo/simple"
import Demo0Source from "./demo/simple.tsx?raw"
import Demo1 from "./demo/error"
import Demo1Source from "./demo/error.tsx?raw"
import Demo2 from "./demo/vertical"
import Demo2Source from "./demo/vertical.tsx?raw"
import Demo3 from "./demo/clickable"
import Demo3Source from "./demo/clickable.tsx?raw"
import Demo4 from "./demo/panel"
import Demo4Source from "./demo/panel.tsx?raw"
import Demo5 from "./demo/icon"
import Demo5Source from "./demo/icon.tsx?raw"
import Demo6 from "./demo/title-placement"
import Demo6Source from "./demo/title-placement.tsx?raw"
import Demo7 from "./demo/max-count"
import Demo7Source from "./demo/max-count.tsx?raw"
import Demo8 from "./demo/progress-dot"
import Demo8Source from "./demo/progress-dot.tsx?raw"
import Demo9 from "./demo/nav"
import Demo9Source from "./demo/nav.tsx?raw"
import Demo10 from "./demo/inline"
import Demo10Source from "./demo/inline.tsx?raw"
import Demo11 from "./demo/inline-variant"
import Demo11Source from "./demo/inline-variant.tsx?raw"
import Demo12 from "./demo/style-class"
import Demo12Source from "./demo/style-class.tsx?raw"
import Demo13 from "./demo/_semantic"
import Demo14 from "./demo/_semantic_items"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"current":{"description":"Đặt bước hiện tại, đếm từ 0. Bạn có thể ghi đè trạng thái này bằng `status` của `Step`"},"iconRender":{"description":"Render icon tuỳ chỉnh, hãy ưu tiên dùng `items.icon`"},"initial":{"description":"Đặt bước ban đầu, đếm từ 0"},"maxCount":{"description":"Số bước tối đa được hiển thị (`>= 3`). Các đoạn bị ẩn được gộp thành các bước dấu ba chấm bị vô hiệu hoá."},"orientation":{"description":"Chỉ định hướng của thanh bước, `horizontal` hoặc `vertical`"},"percent":{"description":"Phần trăm vòng tiến độ của bước hiện tại ở trạng thái `process` (chỉ có tác dụng với Steps cơ bản)"},"responsive":{"description":"Chuyển sang hướng dọc khi độ rộng màn hình nhỏ hơn `532px`"},"size":{"description":"Chỉ định kích thước của thanh bước, hiện hỗ trợ `medium` và `small`"},"status":{"description":"Chỉ định trạng thái của bước hiện tại, có thể đặt là một trong các giá trị sau: `wait` `process` `finish` `error`"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"titlePlacement":{"description":"Đặt tiêu đề và nội dung theo hướng `horizontal` hoặc `vertical`"},"type":{"description":"Kiểu của steps, có thể đặt là một trong các giá trị sau: `default` `dot` `inline` `navigation` `panel`"},"variant":{"description":"Cấu hình variant của style"},"onChange":{"description":"Kích hoạt khi Step thay đổi"},"items":{"description":"Nội dung StepItem"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Thanh điều hướng hướng dẫn người dùng đi qua các bước của một tác vụ." : "A navigation bar that guides users through the steps of a task."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi một tác vụ phức tạp hoặc có thứ tự nhất định giữa các tác vụ con, ta có thể chia nhỏ thành nhiều bước để mọi thứ dễ thực hiện hơn.\n\n## Ví dụ" : "## When To Use\n\nWhen a given task is complicated or has a certain sequence in the series of subtasks, we can decompose it into several steps to make things easier.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="steps-demo-simple" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Thanh bước cơ bản nhất. Dùng thuộc tính `variant` để đặt các style khác nhau và `size` để điều khiển kích thước." : "The most basic step bar. Use the `variant` property to set different styles and `size` to control the size."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-error" title="Error status" of={ErrorStatus} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bằng cách dùng `status` của `Steps`, bạn có thể chỉ định trạng thái cho bước hiện tại." : "By using `status` of `Steps`, you can specify the state for current step."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-vertical" title="Vertical" of={Vertical} code={Demo2Source}>
        <DocMarkdown>{vi ? "Thanh bước đơn giản theo chiều dọc." : "A simple step bar in the vertical orientation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-clickable" title="Clickable" of={Clickable} code={Demo3Source}>
        <DocMarkdown>{vi ? "Đặt `onChange` để làm cho Steps có thể nhấp được." : "Setting `onChange` makes Steps clickable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-panel" title="Panel Steps" of={PanelSteps} code={Demo4Source}>
        <DocMarkdown>{vi ? "Steps kiểu panel." : "Panel style steps."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-icon" title="With icon" of={WithIcon} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng icon riêng bằng cách đặt thuộc tính `icon` cho `items`." : "You can use your own custom icons by setting the property `icon` for `items`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-title-placement" title="Title Placement and Progress" of={TitlePlacementAndProgress} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng `titlePlacement` để đặt vị trí nhãn và hiển thị tiến độ qua `percent`." : "Use `titlePlacement` to set the label position and display the progress through `percent`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-max-count" title="Max Count" of={MaxCount} code={Demo7Source}>
        <DocMarkdown>{vi ? "Dùng `maxCount` để giới hạn số bước hiển thị. Các đoạn bị ẩn được gộp thành các bước dấu ba chấm." : "Use `maxCount` to limit visible steps. Hidden ranges are collapsed into ellipsis steps."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-progress-dot" title="Dot Style" of={DotStyle} code={Demo8Source}>
        <DocMarkdown>{vi ? "Steps với style chấm tiến độ." : "Steps with progress dot style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-nav" title="Navigation Steps" of={NavigationSteps} code={Demo9Source}>
        <DocMarkdown>{vi ? "Steps điều hướng." : "Navigation steps."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-inline" title="Inline Steps" of={InlineSteps} code={Demo10Source}>
        <DocMarkdown>{vi ? "Steps kiểu inline, phù hợp để hiển thị quy trình và trạng thái hiện tại của đối tượng trong ngữ cảnh nội dung danh sách." : "Inline type steps, suitable for displaying the process and current state of the object in the list content scene."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-inline-variant" title="Inline Style Combination" of={InlineStyleCombination} code={Demo11Source}>
        <DocMarkdown>{vi ? "Thanh bước inline chỉnh style và căn chỉnh thông qua `offset`." : "Inline step bar modifies the style and aligns through `offset`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="steps-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo12Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Steps bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Steps by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Steps\n\nToàn bộ thanh bước.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| current | Đặt bước hiện tại, đếm từ 0. Bạn có thể ghi đè trạng thái này bằng `status` của `Step` | number | 0 | × |\n| iconRender | Render icon tuỳ chỉnh, hãy ưu tiên dùng `items.icon` | (oriNode, info: { index, active, item }) => ReactNode | - | × |\n| initial | Đặt bước ban đầu, đếm từ 0 | number | 0 | × |\n| maxCount | Số bước tối đa được hiển thị (`>= 3`). Các đoạn bị ẩn được gộp thành các bước dấu ba chấm bị vô hiệu hoá. | number | - | × |\n| orientation | Chỉ định hướng của thanh bước, `horizontal` hoặc `vertical` | string | `horizontal` | × |\n| percent | Phần trăm vòng tiến độ của bước hiện tại ở trạng thái `process` (chỉ có tác dụng với Steps cơ bản) | number | - | × |\n| responsive | Chuyển sang hướng dọc khi độ rộng màn hình nhỏ hơn `532px` | boolean | true | × |\n| size | Chỉ định kích thước của thanh bước, hiện hỗ trợ `medium` và `small` | string | `medium` | × |\n| status | Chỉ định trạng thái của bước hiện tại, có thể đặt là một trong các giá trị sau: `wait` `process` `finish` `error` | string | `process` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| titlePlacement | Đặt tiêu đề và nội dung theo hướng `horizontal` hoặc `vertical` | string | `horizontal` | × |\n| type | Kiểu của steps, có thể đặt là một trong các giá trị sau: `default` `dot` `inline` `navigation` `panel` | string | `default` | × |\n| variant | Cấu hình variant của style | `filled` \\| `outlined` | `filled` | × |\n| onChange | Kích hoạt khi Step thay đổi | (current) => void | - | × |\n| items | Nội dung StepItem | [StepItem](#stepitem) | [] | × |\n\n### StepItem\n\nMột bước đơn lẻ trong thanh bước.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| content | Mô tả của bước, thuộc tính tuỳ chọn | ReactNode | - |\n| disabled | Vô hiệu hoá nhấp chuột | boolean | false |\n| icon | Icon của bước, thuộc tính tuỳ chọn | ReactNode | - |\n| status | Chỉ định trạng thái. Sẽ được tự động đặt theo `current` của `Steps` nếu không cấu hình. Các giá trị tuỳ chọn: `wait` `process` `finish` `error` | string | `wait` |\n| subTitle | Phụ đề của bước | ReactNode | - |\n| title | Tiêu đề của bước | ReactNode | - |\n\n## Semantic DOM\n\n### Steps" : "## API\n\n### Steps\n\nThe whole of the step bar.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| current | To set the current step, counting from 0. You can overwrite this state by using `status` of `Step` | number | 0 | × |\n| iconRender | Custom render icon, please use `items.icon` first | (oriNode, info: { index, active, item }) => ReactNode | - | × |\n| initial | Set the initial step, counting from 0 | number | 0 | × |\n| maxCount | Maximum number of step items to display (`>= 3`). Hidden ranges are collapsed into disabled ellipsis steps. | number | - | × |\n| orientation | To specify the orientation of the step bar, `horizontal` or `vertical` | string | `horizontal` | × |\n| percent | Progress circle percentage of current step in `process` status (only works on basic Steps) | number | - | × |\n| responsive | Change to vertical direction when screen width smaller than `532px` | boolean | true | × |\n| size | To specify the size of the step bar, `medium` and `small` are currently supported | string | `medium` | × |\n| status | To specify the status of current step, can be set to one of the following values: `wait` `process` `finish` `error` | string | `process` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| titlePlacement | Place title and content with `horizontal` or `vertical` direction | string | `horizontal` | × |\n| type | Type of steps, can be set to one of the following values: `default` `dot` `inline` `navigation` `panel` | string | `default` | × |\n| variant | Config style variant | `filled` \\| `outlined` | `filled` | × |\n| onChange | Trigger when Step is changed | (current) => void | - | × |\n| items | StepItem content | [StepItem](#stepitem) | [] | × |\n\n### StepItem\n\nA single step in the step bar.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| content | Description of the step, optional property | ReactNode | - |\n| disabled | Disable click | boolean | false |\n| icon | Icon of the step, optional property | ReactNode | - |\n| status | To specify the status. It will be automatically set by `current` of `Steps` if not configured. Optional values are: `wait` `process` `finish` `error` | string | `wait` |\n| subTitle | Subtitle of the step | ReactNode | - |\n| title | Title of the step | ReactNode | - |\n\n## Semantic DOM\n\n### Steps"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"### StepItem"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo14 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Steps" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Navigation/Steps",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Thanh điều hướng hướng dẫn người dùng đi qua các bước của một tác vụ." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"current":1,"items":[{"title":"Finished"},{"title":"In Progress"},{"title":"Waiting"}]},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"current":{"description":"To set the current step, counting from 0. You can overwrite this state by using `status` of `Step`","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"iconRender":{"description":"Custom render icon, please use `items.icon` first","table":{"type":{"summary":"(oriNode, info: { index, active, item }) => ReactNode"}},"control":false},"initial":{"description":"Set the initial step, counting from 0","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"maxCount":{"description":"Maximum number of step items to display (`>= 3`). Hidden ranges are collapsed into disabled ellipsis steps.","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"orientation":{"description":"To specify the orientation of the step bar, `horizontal` or `vertical`","table":{"type":{"summary":"string"},"defaultValue":{"summary":"horizontal"}},"control":{"type":"text"}},"percent":{"description":"Progress circle percentage of current step in `process` status (only works on basic Steps)","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"responsive":{"description":"Change to vertical direction when screen width smaller than `532px`","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"size":{"description":"To specify the size of the step bar, `medium` and `small` are currently supported","table":{"type":{"summary":"string"},"defaultValue":{"summary":"medium"}},"control":{"type":"text"}},"status":{"description":"To specify the status of current step, can be set to one of the following values: `wait` `process` `finish` `error`","table":{"type":{"summary":"string"},"defaultValue":{"summary":"process"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"titlePlacement":{"description":"Place title and content with `horizontal` or `vertical` direction","table":{"type":{"summary":"string"},"defaultValue":{"summary":"horizontal"}},"control":{"type":"text"}},"type":{"description":"Type of steps, can be set to one of the following values: `default` `dot` `inline` `navigation` `panel`","table":{"type":{"summary":"string"},"defaultValue":{"summary":"default"}},"control":{"type":"text"}},"variant":{"description":"Config style variant","table":{"type":{"summary":"filled | outlined"},"defaultValue":{"summary":"filled"}},"control":{"type":"select"},"options":["filled","outlined"]},"onChange":{"description":"Trigger when Step is changed","table":{"type":{"summary":"(current) => void"}},"action":"onChange"},"items":{"description":"StepItem content","table":{"type":{"summary":"StepItem"},"defaultValue":{"summary":"[]"}},"control":false}},
  render: (args) => <Steps {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Steps, 'Steps']]).get(el.type) ?? 'Component'),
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
      description: { story: "Thanh bước cơ bản nhất. Dùng thuộc tính `variant` để đặt các style khác nhau và `size` để điều khiển kích thước." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Error status */
export const ErrorStatus: Story = {
  name: "Error status",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bằng cách dùng `status` của `Steps`, bạn có thể chỉ định trạng thái cho bước hiện tại." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Vertical */
export const Vertical: Story = {
  name: "Vertical",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Thanh bước đơn giản theo chiều dọc." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Clickable */
export const Clickable: Story = {
  name: "Clickable",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Đặt `onChange` để làm cho Steps có thể nhấp được." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Panel Steps */
export const PanelSteps: Story = {
  name: "Panel Steps",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Steps kiểu panel." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** With icon */
export const WithIcon: Story = {
  name: "With icon",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng icon riêng bằng cách đặt thuộc tính `icon` cho `items`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Title Placement and Progress */
export const TitlePlacementAndProgress: Story = {
  name: "Title Placement and Progress",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng `titlePlacement` để đặt vị trí nhãn và hiển thị tiến độ qua `percent`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Max Count */
export const MaxCount: Story = {
  name: "Max Count",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Dùng `maxCount` để giới hạn số bước hiển thị. Các đoạn bị ẩn được gộp thành các bước dấu ba chấm." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Dot Style */
export const DotStyle: Story = {
  name: "Dot Style",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Steps với style chấm tiến độ." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Navigation Steps */
export const NavigationSteps: Story = {
  name: "Navigation Steps",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Steps điều hướng." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Inline Steps */
export const InlineSteps: Story = {
  name: "Inline Steps",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Steps kiểu inline, phù hợp để hiển thị quy trình và trạng thái hiện tại của đối tượng trong ngữ cảnh nội dung danh sách." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Inline Style Combination */
export const InlineStyleCombination: Story = {
  name: "Inline Style Combination",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Thanh bước inline chỉnh style và căn chỉnh thông qua `offset`." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Steps bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
