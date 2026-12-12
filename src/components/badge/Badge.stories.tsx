// Docs page and examples: badge. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Badge, Avatar } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/no-wrapper"
import Demo1Source from "./demo/no-wrapper.tsx?raw"
import Demo2 from "./demo/overflow"
import Demo2Source from "./demo/overflow.tsx?raw"
import Demo3 from "./demo/dot"
import Demo3Source from "./demo/dot.tsx?raw"
import Demo4 from "./demo/change"
import Demo4Source from "./demo/change.tsx?raw"
import Demo5 from "./demo/link"
import Demo5Source from "./demo/link.tsx?raw"
import Demo6 from "./demo/offset"
import Demo6Source from "./demo/offset.tsx?raw"
import Demo7 from "./demo/size"
import Demo7Source from "./demo/size.tsx?raw"
import Demo8 from "./demo/status"
import Demo8Source from "./demo/status.tsx?raw"
import Demo9 from "./demo/colorful"
import Demo9Source from "./demo/colorful.tsx?raw"
import Demo10 from "./demo/ribbon"
import Demo10Source from "./demo/ribbon.tsx?raw"
import Demo11 from "./demo/style-class"
import Demo11Source from "./demo/style-class.tsx?raw"
import Demo12 from "./demo/_semantic"
import Demo13 from "./demo/_semantic_ribbon"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"color":{"description":"Tuỳ chỉnh màu chấm của Badge"},"count":{"description":"Số hiển thị trong badge"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"dot":{"description":"Có hiển thị chấm đỏ thay cho `count` hay không"},"offset":{"description":"Đặt độ lệch của chấm badge"},"overflowCount":{"description":"Số lớn nhất được hiển thị"},"showZero":{"description":"Có hiển thị badge khi `count` bằng không hay không"},"size":{"description":"Nếu đã đặt `count`, `size` đặt kích thước của badge"},"status":{"description":"Đặt Badge thành chấm trạng thái"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"text":{"description":"Nếu đã đặt `status`, `text` đặt văn bản hiển thị của `dot` trạng thái"},"title":{"description":"Văn bản hiển thị khi rê chuột lên badge. Đặt `null` hoặc `false` để bỏ tooltip mặc định của trình duyệt"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Giá trị số nhỏ hoặc mô tả trạng thái cho các phần tử UI." : "Small numerical value or status descriptor for UI elements."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nBadge thường xuất hiện gần thông báo hoặc avatar người dùng để thu hút sự chú ý, điển hình là hiển thị số tin nhắn chưa đọc.\n\n## Ví dụ" : "## When To Use\n\nBadge normally appears in proximity to notifications or user avatars with eye-catching appeal, typically displaying unread messages count.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="badge-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất. Badge sẽ bị ẩn khi `count` là `0`, nhưng có thể dùng `showZero` để hiển thị." : "Simplest Usage. Badge will be hidden when `count` is `0`, but we can use `showZero` to show it."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-no-wrapper" title="Standalone" of={Standalone} code={Demo1Source}>
        <DocMarkdown>{vi ? "Dùng độc lập khi không có children." : "Used in standalone when children is empty."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-overflow" title="Overflow Count" of={OverflowCount} code={Demo2Source}>
        <DocMarkdown>{vi ? "`${overflowCount}+` được hiển thị khi count lớn hơn `overflowCount`. Giá trị mặc định của `overflowCount` là `99`." : "`${overflowCount}+` is displayed when count is larger than `overflowCount`. The default value of `overflowCount` is `99`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-dot" title="Red badge" of={RedBadge} code={Demo3Source}>
        <DocMarkdown>{vi ? "Chỉ hiển thị một chấm đỏ, không kèm số cụ thể. Nếu count bằng 0, chấm sẽ không hiển thị." : "This will simply display a red badge, without a specific count. If count equals 0, it won't display the dot."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-change" title="Dynamic" of={Dynamic} code={Demo4Source}>
        <DocMarkdown>{vi ? "Số đếm sẽ có hiệu ứng chuyển động khi thay đổi." : "The count will be animated as it changes."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-link" title="Clickable" of={Clickable} code={Demo5Source}>
        <DocMarkdown>{vi ? "Badge có thể được bọc bằng thẻ `a` để trở thành liên kết." : "The badge can be wrapped with `a` tag to make it linkable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-offset" title="Offset" of={Offset} code={Demo6Source}>
        <DocMarkdown>{vi ? "Đặt độ lệch của chấm badge, định dạng là `[left, top]`, biểu thị độ lệch của chấm trạng thái so với vị trí mặc định theo chiều trái và trên." : "Set offset of the badge dot, the format is `[left, top]`, which represents the offset of the status dot from the left and top of the default position."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-size" title="Size" of={Size} code={Demo7Source}>
        <DocMarkdown>{vi ? "Đặt kích thước cho Badge dạng số." : "Set size of numeral Badge."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-status" title="Status" of={Status} code={Demo8Source}>
        <DocMarkdown>{vi ? "Badge độc lập kèm trạng thái." : "Standalone badge with status."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-colorful" title="Colorful Badge" of={ColorfulBadge} code={Demo9Source}>
        <DocMarkdown>{vi ? "Chúng tôi cài sẵn một loạt style Badge nhiều màu để dùng trong các tình huống khác nhau. Bạn cũng có thể đặt chuỗi màu hex để tuỳ chỉnh màu." : "We preset a series of colorful Badge styles for use in different situations. You can also set it to a hex color string for custom color."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-ribbon" title="Ribbon" of={Ribbon} code={Demo10Source}>
        <DocMarkdown>{vi ? "Dùng badge dạng ruy băng." : "Use ribbon badge."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="badge-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo11Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Badge bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Badge by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Badge\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| color | Tuỳ chỉnh màu chấm của Badge | string | - | × |\n| count | Số hiển thị trong badge | ReactNode | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dot | Có hiển thị chấm đỏ thay cho `count` hay không | boolean | false | × |\n| offset | Đặt độ lệch của chấm badge | \\[number, number] | - | × |\n| overflowCount | Số lớn nhất được hiển thị | number | 99 | × |\n| showZero | Có hiển thị badge khi `count` bằng không hay không | boolean | false | × |\n| size | Nếu đã đặt `count`, `size` đặt kích thước của badge | `medium` \\| `small` | - | × |\n| status | Đặt Badge thành chấm trạng thái | `success` \\| `processing` \\| `default` \\| `error` \\| `warning` | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| text | Nếu đã đặt `status`, `text` đặt văn bản hiển thị của `dot` trạng thái | ReactNode | - | × |\n| title | Văn bản hiển thị khi rê chuột lên badge. Đặt `null` hoặc `false` để bỏ tooltip mặc định của trình duyệt | string \\| null \\| false | - | × |\n\n### Badge.Ribbon\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| color | Tuỳ chỉnh màu của Ribbon | string | - | × |\n| placement | Vị trí của Ribbon, `start` và `end` theo hướng văn bản (RTL hoặc LTR) | `start` \\| `end` | `end` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| text | Nội dung bên trong Ribbon | ReactNode | - | × |\n\n## Semantic DOM\n\n### Badge" : "## API\n\n### Badge\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| color | Customize Badge dot color | string | - | × |\n| count | Number to show in badge | ReactNode | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dot | Whether to display a red dot instead of `count` | boolean | false | × |\n| offset | Set offset of the badge dot | \\[number, number] | - | × |\n| overflowCount | Max count to show | number | 99 | × |\n| showZero | Whether to show badge when `count` is zero | boolean | false | × |\n| size | If `count` is set, `size` sets the size of badge | `medium` \\| `small` | - | × |\n| status | Set Badge as a status dot | `success` \\| `processing` \\| `default` \\| `error` \\| `warning` | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| text | If `status` is set, `text` sets the display text of the status `dot` | ReactNode | - | × |\n| title | Text to show when hovering over the badge. Set to `null` or `false` to remove the native tooltip | string \\| null \\| false | - | × |\n\n### Badge.Ribbon\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| color | Customize Ribbon color | string | - | × |\n| placement | The placement of the Ribbon, `start` and `end` follow text direction (RTL or LTR) | `start` \\| `end` | `end` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| text | Content inside the Ribbon | ReactNode | - | × |\n\n## Semantic DOM\n\n### Badge"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo12 /></div></DocUnstyled>
      <DocMarkdown>{"### Badge.Ribbon"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Badge" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Badge",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Giá trị số nhỏ hoặc mô tả trạng thái cho các phần tử UI." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"count":5},
  argTypes: {"color":{"description":"Customize Badge dot color","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"count":{"description":"Number to show in badge","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"dot":{"description":"Whether to display a red dot instead of `count`","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"offset":{"description":"Set offset of the badge dot","table":{"type":{"summary":"[number, number]"}},"control":false},"overflowCount":{"description":"Max count to show","table":{"type":{"summary":"number"},"defaultValue":{"summary":"99"}},"control":{"type":"number"}},"showZero":{"description":"Whether to show badge when `count` is zero","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"size":{"description":"If `count` is set, `size` sets the size of badge","table":{"type":{"summary":"medium | small"}},"control":{"type":"select"},"options":["medium","small"]},"status":{"description":"Set Badge as a status dot","table":{"type":{"summary":"success | processing | default | error | warning"}},"control":{"type":"select"},"options":["success","processing","default","error","warning"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"text":{"description":"If `status` is set, `text` sets the display text of the status `dot`","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"title":{"description":"Text to show when hovering over the badge. Set to `null` or `false` to remove the native tooltip","table":{"type":{"summary":"string | null | false"}},"control":false}},
  render: (args) => <Badge {...args}><Avatar shape="square" size="large" /></Badge>,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Badge, 'Badge'], [Avatar, 'Avatar']]).get(el.type) ?? 'Component'),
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
      description: { story: "Cách dùng đơn giản nhất. Badge sẽ bị ẩn khi `count` là `0`, nhưng có thể dùng `showZero` để hiển thị." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Standalone */
export const Standalone: Story = {
  name: "Standalone",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Dùng độc lập khi không có children." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Overflow Count */
export const OverflowCount: Story = {
  name: "Overflow Count",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "`${overflowCount}+` được hiển thị khi count lớn hơn `overflowCount`. Giá trị mặc định của `overflowCount` là `99`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Red badge */
export const RedBadge: Story = {
  name: "Red badge",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Chỉ hiển thị một chấm đỏ, không kèm số cụ thể. Nếu count bằng 0, chấm sẽ không hiển thị." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Dynamic */
export const Dynamic: Story = {
  name: "Dynamic",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Số đếm sẽ có hiệu ứng chuyển động khi thay đổi." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Clickable */
export const Clickable: Story = {
  name: "Clickable",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Badge có thể được bọc bằng thẻ `a` để trở thành liên kết." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Offset */
export const Offset: Story = {
  name: "Offset",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Đặt độ lệch của chấm badge, định dạng là `[left, top]`, biểu thị độ lệch của chấm trạng thái so với vị trí mặc định theo chiều trái và trên." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Đặt kích thước cho Badge dạng số." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Badge độc lập kèm trạng thái." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Colorful Badge */
export const ColorfulBadge: Story = {
  name: "Colorful Badge",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Chúng tôi cài sẵn một loạt style Badge nhiều màu để dùng trong các tình huống khác nhau. Bạn cũng có thể đặt chuỗi màu hex để tuỳ chỉnh màu." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Ribbon */
export const Ribbon: Story = {
  name: "Ribbon",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Dùng badge dạng ruy băng." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Badge bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}
