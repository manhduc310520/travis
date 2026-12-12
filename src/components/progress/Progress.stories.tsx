// Docs page and examples: progress. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Progress } from '@fabi/ui'
import Demo0 from "./demo/line"
import Demo0Source from "./demo/line.tsx?raw"
import Demo1 from "./demo/circle"
import Demo1Source from "./demo/circle.tsx?raw"
import Demo2 from "./demo/line-mini"
import Demo2Source from "./demo/line-mini.tsx?raw"
import Demo3 from "./demo/circle-micro"
import Demo3Source from "./demo/circle-micro.tsx?raw"
import Demo4 from "./demo/circle-mini"
import Demo4Source from "./demo/circle-mini.tsx?raw"
import Demo5 from "./demo/dynamic"
import Demo5Source from "./demo/dynamic.tsx?raw"
import Demo6 from "./demo/format"
import Demo6Source from "./demo/format.tsx?raw"
import Demo7 from "./demo/dashboard"
import Demo7Source from "./demo/dashboard.tsx?raw"
import Demo8 from "./demo/segment"
import Demo8Source from "./demo/segment.tsx?raw"
import Demo9 from "./demo/linecap"
import Demo9Source from "./demo/linecap.tsx?raw"
import Demo10 from "./demo/gradient-line"
import Demo10Source from "./demo/gradient-line.tsx?raw"
import Demo11 from "./demo/steps"
import Demo11Source from "./demo/steps.tsx?raw"
import Demo12 from "./demo/circle-steps"
import Demo12Source from "./demo/circle-steps.tsx?raw"
import Demo13 from "./demo/size"
import Demo13Source from "./demo/size.tsx?raw"
import Demo14 from "./demo/info-position"
import Demo14Source from "./demo/info-position.tsx?raw"
import Demo15 from "./demo/style-class"
import Demo15Source from "./demo/style-class.tsx?raw"
import Demo16 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"format":{"description":"Hàm template của nội dung"},"percent":{"description":"Đặt phần trăm hoàn thành"},"railColor":{"description":"Màu của phần chưa được lấp đầy"},"showInfo":{"description":"Có hiển thị giá trị tiến độ và icon trạng thái hay không"},"status":{"description":"Đặt trạng thái của Progress, các lựa chọn: `success` `exception` `normal` `active`(chỉ với line)"},"strokeColor":{"description":"Màu của thanh tiến độ"},"strokeLinecap":{"description":"Đặt kiểu đầu nét của tiến độ","type":"round | butt | square, xem stroke-linecap"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"success":{"description":"Cấu hình cho phần tiến độ thành công"},"type":{"description":"Đặt kiểu, các lựa chọn: `line` `circle` `dashboard`"},"size":{"description":"Kích thước Progress"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị tiến độ hiện tại của một thao tác." : "Display the current progress of the operation."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nNếu một thao tác mất nhiều thời gian để hoàn thành, bạn có thể dùng `Progress` để hiển thị tiến độ và trạng thái hiện tại.\n\n- Khi một thao tác làm gián đoạn giao diện hiện tại, hoặc cần chạy nền hơn 2 giây.\n- Khi cần hiển thị phần trăm hoàn thành của một thao tác.\n\n## Ví dụ" : "## When To Use\n\nIf it will take a long time to complete an operation, you can use `Progress` to show the current progress and status.\n\n- When an operation will interrupt the current interface, or it needs to run in the background for more than 2 seconds.\n- When you need to display the completion percentage of an operation.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="progress-demo-line" title="Progress bar" of={ProgressBar} code={Demo0Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ tiêu chuẩn." : "A standard progress bar."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-circle" title="Circular progress bar" of={CircularProgressBar} code={Demo1Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ hình tròn." : "A circular progress bar."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-line-mini" title="Mini size progress bar" of={MiniSizeProgressBar} code={Demo2Source}>
        <DocMarkdown>{vi ? "Phù hợp với vùng hẹp." : "Appropriate for a narrow area."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-circle-micro" title="Responsive circular progress bar" of={ResponsiveCircularProgressBar} code={Demo3Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ hình tròn responsive. Khi `width` nhỏ hơn 20, thông tin tiến độ sẽ hiển thị trong Tooltip." : "Responsive circular progress bar. When `width` is smaller than 20, progress information will be displayed in Tooltip."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-circle-mini" title="Mini size circular progress bar" of={MiniSizeCircularProgressBar} code={Demo4Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ hình tròn nhỏ hơn." : "A smaller circular progress bar."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-dynamic" title="Dynamic" of={Dynamic} code={Demo5Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ động sẽ tốt hơn." : "A dynamic progress bar is better."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-format" title="Custom text format" of={CustomTextFormat} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt văn bản tuỳ chỉnh qua prop `format`." : "You can set a custom text by setting the `format` prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-dashboard" title="Dashboard" of={Dashboard} code={Demo7Source}>
        <DocMarkdown>{vi ? "Đặt `type=dashboard` để dễ dàng có kiểu tiến độ dạng dashboard." : "By setting `type=dashboard`, you can get a dashboard style of progress easily."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-segment" title="Progress bar with success segment" of={ProgressBarWithSuccessSegment} code={Demo8Source}>
        <DocMarkdown>{vi ? "Hiển thị nhiều phần của tiến độ với các trạng thái khác nhau." : "Show several parts of progress with different status."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-linecap" title="Stroke Linecap" of={StrokeLinecap} code={Demo9Source}>
        <DocMarkdown>{vi ? "Đặt `strokeLinecap=\"butt\"` để đổi đầu nét từ `round` sang `butt`, xem [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) để biết thêm." : "By setting `strokeLinecap=\"butt\"`, you can change the linecaps from `round` to `butt`, see [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) for more information."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-gradient-line" title="Custom line gradient" of={CustomLineGradient} code={Demo10Source}>
        <DocMarkdown>{vi ? "Gradient bao quanh, `circle` và `dashboard` sẽ bỏ qua `strokeLinecap` khi đặt gradient." : "Gradient encapsulation, `circle` and `dashboard` will ignore `strokeLinecap` when setting gradient."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-steps" title="Progress bar with steps" of={ProgressBarWithSteps} code={Demo11Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ theo từng bước." : "A progress bar with steps."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-circle-steps" title="Circular progress bar with steps" of={CircularProgressBarWithSteps} code={Demo12Source}>
        <DocMarkdown>{vi ? "Thanh tiến độ hình tròn hỗ trợ các bước và phân đoạn màu, khoảng hở mặc định là 2px." : "A circular progress bar that support steps and color segments, default gap is 2px."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-size" title="Progress size" of={ProgressSize} code={Demo13Source}>
        <DocMarkdown>{vi ? "Kích thước của tiến độ." : "The size of progress."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-info-position" title="Change progress value position" of={ChangeProgressValuePosition} code={Demo14Source}>
        <DocMarkdown>{vi ? "Đổi vị trí của giá trị tiến độ, bạn có thể dùng `percentPosition` để điều chỉnh sao cho giá trị nằm bên trong, bên ngoài hoặc ở phía dưới thanh tiến độ." : "Change the position of the progress value, you can use `percentPosition` to adjust it so that the progress bar value is inside, outside or at the bottom of the progress bar."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="progress-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo15Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Progress bằng cách truyền object hoặc function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Progress by passing objects or functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\nCác thuộc tính dùng chung cho mọi kiểu.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| format | Hàm template của nội dung | function(percent, successPercent) | (percent) => percent + `%` | × |\n| percent | Đặt phần trăm hoàn thành | number | 0 | × |\n| railColor | Màu của phần chưa được lấp đầy | string | - | × |\n| showInfo | Có hiển thị giá trị tiến độ và icon trạng thái hay không | boolean | true | × |\n| status | Đặt trạng thái của Progress, các lựa chọn: `success` `exception` `normal` `active`(chỉ với line) | string | - | × |\n| strokeColor | Màu của thanh tiến độ | string | - | × |\n| strokeLinecap | Đặt kiểu đầu nét của tiến độ | `round` \\| `butt` \\| `square`, xem [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) | `round` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| success | Cấu hình cho phần tiến độ thành công | { percent: number, strokeColor: string } | - | × |\n| type | Đặt kiểu, các lựa chọn: `line` `circle` `dashboard` | string | `line` | × |\n| size | Kích thước Progress | number \\| \\[number \\| string, number] \\| { width: number, height: number } \\| \"small\" \\| \"medium\" | \"medium\" | × |\n\n### `type=\"line\"`\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| steps | Tổng số bước | number | - |\n| rounding | Hàm làm tròn giá trị | (step: number) => number | Math.round |\n| strokeColor | Màu của thanh tiến độ, render `linear-gradient` khi truyền object, có thể nhận `string[]` khi có `steps`. | string \\| string[] \\| { from: string; to: string; direction: string } | - |\n| percentPosition | Vị trí giá trị tiến độ, truyền vào object, `align` chỉ vị trí ngang của giá trị, `type` chỉ giá trị nằm bên trong hay bên ngoài thanh tiến độ | { align: string; type: string } | { align: \\\"end\\\", type: \\\"outer\\\" } |\n\n### `type=\"circle\"`\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| steps | Tổng số bước. Khi truyền object, `count` là số bước và `gap` là khoảng cách giữa chúng. Khi truyền số, giá trị mặc định của `gap` là 2. | number \\| { count: number, gap: number } | - |\n| strokeColor | Màu của tiến độ hình tròn, render gradient khi truyền object | string \\| { number%: string } | - |\n| strokeWidth | Đặt độ rộng của tiến độ hình tròn, đơn vị: phần trăm chiều rộng canvas | number | 6 |\n\n### `type=\"dashboard\"`\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| steps | Tổng số bước. Khi truyền object, `count` là số bước và `gap` là khoảng cách giữa chúng. Khi truyền số, giá trị mặc định của `gap` là 2. | number \\| { count: number, gap: number } | - |\n| gapDegree | Góc hở của nửa vòng tròn, 0 ~ 295 | number | 75 |\n| gapPlacement | Vị trí khoảng hở, các lựa chọn: `top` `bottom` `start` `end` | string | `bottom` |\n| strokeWidth | Đặt độ rộng của tiến độ dashboard, đơn vị: phần trăm chiều rộng canvas | number | 6 |\n\n## Semantic DOM" : "## API\n\nProperties that shared by all types.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| format | The template function of the content | function(percent, successPercent) | (percent) => percent + `%` | × |\n| percent | To set the completion percentage | number | 0 | × |\n| railColor | The color of unfilled part | string | - | × |\n| showInfo | Whether to display the progress value and the status icon | boolean | true | × |\n| status | To set the status of the Progress, options: `success` `exception` `normal` `active`(line only) | string | - | × |\n| strokeColor | The color of progress bar | string | - | × |\n| strokeLinecap | To set the style of the progress linecap | `round` \\| `butt` \\| `square`, see [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) | `round` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| success | Configs of successfully progress bar | { percent: number, strokeColor: string } | - | × |\n| type | To set the type, options: `line` `circle` `dashboard` | string | `line` | × |\n| size | Progress size | number \\| \\[number \\| string, number] \\| { width: number, height: number } \\| \"small\" \\| \"medium\" | \"medium\" | × |\n\n### `type=\"line\"`\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| steps | The total step count | number | - |\n| rounding | The function to round the value | (step: number) => number | Math.round |\n| strokeColor | The color of progress bar, render `linear-gradient` when passing an object, could accept `string[]` when has `steps`. | string \\| string[] \\| { from: string; to: string; direction: string } | - |\n| percentPosition | Progress value position, passed in object, `align` indicates the horizontal position of the value, `type` indicates whether the value is inside or outside the progress bar | { align: string; type: string } | { align: \\\"end\\\", type: \\\"outer\\\" } |\n\n### `type=\"circle\"`\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| steps | The total step count. When passing an object, `count` refers to the number of steps, and `gap` refers to the distance between them. When passing a number, the default value for `gap` is 2. | number \\| { count: number, gap: number } | - |\n| strokeColor | The color of circular progress, render gradient when passing an object | string \\| { number%: string } | - |\n| strokeWidth | To set the width of the circular progress, unit: percentage of the canvas width | number | 6 |\n\n### `type=\"dashboard\"`\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| steps | The total step count. When passing an object, `count` refers to the number of steps, and `gap` refers to the distance between them. When passing a number, the default value for `gap` is 2. | number \\| { count: number, gap: number } | - |\n| gapDegree | The gap degree of half circle, 0 ~ 295 | number | 75 |\n| gapPlacement | The gap placement, options: `top` `bottom` `start` `end` | string | `bottom` |\n| strokeWidth | To set the width of the dashboard progress, unit: percentage of the canvas width | number | 6 |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo16 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Progress" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Progress",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị tiến độ hiện tại của một thao tác." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"percent":60,"aria-label":"Progress"},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"format":{"description":"The template function of the content","table":{"type":{"summary":"function(percent, successPercent)"},"defaultValue":{"summary":"(percent) => percent + %"}},"control":false},"percent":{"description":"To set the completion percentage","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"railColor":{"description":"The color of unfilled part","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"showInfo":{"description":"Whether to display the progress value and the status icon","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"status":{"description":"To set the status of the Progress, options: `success` `exception` `normal` `active`(line only)","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"strokeColor":{"description":"The color of progress bar","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"strokeLinecap":{"description":"To set the style of the progress linecap","table":{"type":{"summary":"round | butt | square, see stroke-linecap"},"defaultValue":{"summary":"round"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"success":{"description":"Configs of successfully progress bar","table":{"type":{"summary":"{ percent: number, strokeColor: string }"}},"control":{"type":"object"}},"type":{"description":"To set the type, options: `line` `circle` `dashboard`","table":{"type":{"summary":"string"},"defaultValue":{"summary":"line"}},"control":{"type":"text"}},"size":{"description":"Progress size","table":{"type":{"summary":"number | [number | string, number] | { width: number, height: number } | \"small\" | \"medium\""},"defaultValue":{"summary":"\"medium\""}},"control":{"type":"object"}}},
  render: (args) => <Progress {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Progress, 'Progress']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Progress bar */
export const ProgressBar: Story = {
  name: "Progress bar",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ tiêu chuẩn." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Circular progress bar */
export const CircularProgressBar: Story = {
  name: "Circular progress bar",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ hình tròn." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Mini size progress bar */
export const MiniSizeProgressBar: Story = {
  name: "Mini size progress bar",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Phù hợp với vùng hẹp." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Responsive circular progress bar */
export const ResponsiveCircularProgressBar: Story = {
  name: "Responsive circular progress bar",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ hình tròn responsive. Khi `width` nhỏ hơn 20, thông tin tiến độ sẽ hiển thị trong Tooltip." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Mini size circular progress bar */
export const MiniSizeCircularProgressBar: Story = {
  name: "Mini size circular progress bar",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ hình tròn nhỏ hơn." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Dynamic */
export const Dynamic: Story = {
  name: "Dynamic",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ động sẽ tốt hơn." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom text format */
export const CustomTextFormat: Story = {
  name: "Custom text format",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt văn bản tuỳ chỉnh qua prop `format`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Dashboard */
export const Dashboard: Story = {
  name: "Dashboard",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Đặt `type=dashboard` để dễ dàng có kiểu tiến độ dạng dashboard." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Progress bar with success segment */
export const ProgressBarWithSuccessSegment: Story = {
  name: "Progress bar with success segment",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị nhiều phần của tiến độ với các trạng thái khác nhau." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Stroke Linecap */
export const StrokeLinecap: Story = {
  name: "Stroke Linecap",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Đặt `strokeLinecap=\"butt\"` để đổi đầu nét từ `round` sang `butt`, xem [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) để biết thêm." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom line gradient */
export const CustomLineGradient: Story = {
  name: "Custom line gradient",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Gradient bao quanh, `circle` và `dashboard` sẽ bỏ qua `strokeLinecap` khi đặt gradient." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Progress bar with steps */
export const ProgressBarWithSteps: Story = {
  name: "Progress bar with steps",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ theo từng bước." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Circular progress bar with steps */
export const CircularProgressBarWithSteps: Story = {
  name: "Circular progress bar with steps",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Thanh tiến độ hình tròn hỗ trợ các bước và phân đoạn màu, khoảng hở mặc định là 2px." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Progress size */
export const ProgressSize: Story = {
  name: "Progress size",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Kích thước của tiến độ." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Change progress value position */
export const ChangeProgressValuePosition: Story = {
  name: "Change progress value position",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Đổi vị trí của giá trị tiến độ, bạn có thể dùng `percentPosition` để điều chỉnh sao cho giá trị nằm bên trong, bên ngoài hoặc ở phía dưới thanh tiến độ." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Progress bằng cách truyền object hoặc function qua `classNames` và `styles`." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}
