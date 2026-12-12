// Docs page and examples: skeleton. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/complex"
import Demo1Source from "./demo/complex.tsx?raw"
import Demo2 from "./demo/active"
import Demo2Source from "./demo/active.tsx?raw"
import Demo3 from "./demo/element"
import Demo3Source from "./demo/element.tsx?raw"
import Demo4 from "./demo/children"
import Demo4Source from "./demo/children.tsx?raw"
import Demo5 from "./demo/list"
import Demo5Source from "./demo/list.tsx?raw"
import Demo6 from "./demo/style-class"
import Demo6Source from "./demo/style-class.tsx?raw"
import Demo7 from "./demo/_semantic"
import Demo8 from "./demo/_semantic_element"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Cung cấp placeholder trong lúc chờ nội dung tải, hoặc để hình dung nội dung chưa tồn tại." : "Provide a placeholder while you wait for content to load, or to visualize content that doesn't exist yet."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi một tài nguyên cần nhiều thời gian để tải.\n- Khi component chứa nhiều thông tin, chẳng hạn List hoặc Card.\n- Chỉ hoạt động khi tải dữ liệu lần đầu.\n- Có thể thay bằng Spin trong mọi trường hợp, nhưng Skeleton mang lại trải nghiệm tốt hơn.\n\n## Ví dụ" : "## When To Use\n\n- When a resource needs long time to load.\n- When the component contains lots of information, such as List or Card.\n- Only works when loading data for the first time.\n- Could be replaced by Spin in any situation, but can provide a better user experience.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="skeleton-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng Skeleton đơn giản nhất." : "Simplest Skeleton usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="skeleton-demo-complex" title="Complex combination" of={ComplexCombination} code={Demo1Source}>
        <DocMarkdown>{vi ? "Kết hợp phức tạp với avatar và nhiều đoạn văn." : "Complex combination with avatar and multiple paragraphs."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="skeleton-demo-active" title="Active Animation" of={ActiveAnimation} code={Demo2Source}>
        <DocMarkdown>{vi ? "Hiển thị hiệu ứng động." : "Display active animation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="skeleton-demo-element" title="Button/Avatar/Input/Image/Node" of={ButtonAvatarInputImageNode} code={Demo3Source}>
        <DocMarkdown>{vi ? "Skeleton cho Button, Avatar, Input, Image và Node." : "Skeleton Button, Avatar, Input, Image and Node."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="skeleton-demo-children" title="Contains sub component" of={ContainsSubComponent} code={Demo4Source}>
        <DocMarkdown>{vi ? "Skeleton chứa component con." : "Skeleton contains sub component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="skeleton-demo-list" title="List" of={List} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng skeleton trong component list." : "Use skeleton in list component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="skeleton-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Skeleton bằng cách truyền object hoặc function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Skeleton by passing objects or functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### API chung\n\n> Các API sau dùng chung cho Skeleton, Avatar, Button, Input, Image, Node.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| active | Hiện hiệu ứng chuyển động | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component Skeleton. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component Skeleton. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Skeleton\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| active | Hiển thị hiệu ứng động | boolean | false | × |\n| avatar | Hiển thị placeholder cho avatar | boolean \\| [SkeletonAvatar](#skeletonavatar) | false | × |\n| loading | Hiển thị skeleton khi là true | boolean | - | × |\n| paragraph | Hiển thị placeholder cho đoạn văn | boolean \\| [SkeletonParagraphProps](#skeletonparagraphprops) | true | × |\n| round | Bo tròn đoạn văn và tiêu đề khi là true | boolean | false | × |\n| title | Hiển thị placeholder cho tiêu đề | boolean \\| [SkeletonTitleProps](#skeletontitleprops) | true | × |\n\n#### SkeletonTitleProps\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| -------- | ---------------------- | ---------------- | ------- |\n| width | Đặt chiều rộng của tiêu đề | number \\| string | - |\n\n#### SkeletonParagraphProps\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| rows | Đặt số dòng của đoạn văn | number | - |\n| width | Đặt chiều rộng của đoạn văn. Khi width là một Array, có thể đặt chiều rộng cho từng dòng. Nếu không, chỉ đặt chiều rộng cho dòng cuối | number \\| string \\| Array&lt;number \\| string> | - |\n\n### Skeleton.Avatar\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| active | Hiển thị hiệu ứng động, chỉ có hiệu lực khi dùng avatar độc lập | boolean | false |\n| shape | Đặt hình dạng của avatar | `circle` \\| `square` | `circle` |\n| size | Đặt kích thước của avatar | number \\| `large` \\| `medium` \\| `small` | `medium` |\n\n### Skeleton.Button\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| active | Hiển thị hiệu ứng động | boolean | false |\n| block | Cho phép chiều rộng button vừa với chiều rộng của phần tử cha | boolean | false |\n| shape | Đặt hình dạng của button | `circle` \\| `round` \\| `square` \\| `default` | - |\n| size | Đặt kích thước của button | `large` \\| `medium` \\| `small` | `medium` |\n\n### Skeleton.Input\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| -------- | --------------------- | ------------------------------ | -------- |\n| active | Hiển thị hiệu ứng động | boolean | false |\n| size | Đặt kích thước của input | `large` \\| `medium` \\| `small` | `medium` |\n\n## Semantic DOM\n\n### Skeleton" : "## API\n\n### Common API\n\n> The following APIs are shared by Skeleton, Avatar, Button, Input, Image, Node.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| active | Show animation effect | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the Skeleton component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| styles | Customize inline style for each semantic structure inside the Skeleton component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Skeleton\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| active | Show animation effect | boolean | false | × |\n| avatar | Show avatar placeholder | boolean \\| [SkeletonAvatar](#skeletonavatar) | false | × |\n| loading | Display the skeleton when true | boolean | - | × |\n| paragraph | Show paragraph placeholder | boolean \\| [SkeletonParagraphProps](#skeletonparagraphprops) | true | × |\n| round | Show paragraph and title radius when true | boolean | false | × |\n| title | Show title placeholder | boolean \\| [SkeletonTitleProps](#skeletontitleprops) | true | × |\n\n#### SkeletonTitleProps\n\n| Property | Description | Type | Default |\n| -------- | ---------------------- | ---------------- | ------- |\n| width | Set the width of title | number \\| string | - |\n\n#### SkeletonParagraphProps\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| rows | Set the row count of paragraph | number | - |\n| width | Set the width of paragraph. When width is an Array, it can set the width of each row. Otherwise only set the last row width | number \\| string \\| Array&lt;number \\| string> | - |\n\n### Skeleton.Avatar\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| active | Show animation effect, only valid when used avatar independently | boolean | false |\n| shape | Set the shape of avatar | `circle` \\| `square` | `circle` |\n| size | Set the size of avatar | number \\| `large` \\| `medium` \\| `small` | `medium` |\n\n### Skeleton.Button\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| active | Show animation effect | boolean | false |\n| block | Option to fit button width to its parent width | boolean | false |\n| shape | Set the shape of button | `circle` \\| `round` \\| `square` \\| `default` | - |\n| size | Set the size of button | `large` \\| `medium` \\| `small` | `medium` |\n\n### Skeleton.Input\n\n| Property | Description | Type | Default |\n| -------- | --------------------- | ------------------------------ | -------- |\n| active | Show animation effect | boolean | false |\n| size | Set the size of input | `large` \\| `medium` \\| `small` | `medium` |\n\n## Semantic DOM\n\n### Skeleton"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo7 /></div></DocUnstyled>
      <DocMarkdown>{"### Skeleton.Element"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Skeleton" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Skeleton",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Cung cấp placeholder trong lúc chờ nội dung tải, hoặc để hình dung nội dung chưa tồn tại." } },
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
      description: { story: "Cách dùng Skeleton đơn giản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Complex combination */
export const ComplexCombination: Story = {
  name: "Complex combination",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Kết hợp phức tạp với avatar và nhiều đoạn văn." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Active Animation */
export const ActiveAnimation: Story = {
  name: "Active Animation",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị hiệu ứng động." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Button/Avatar/Input/Image/Node */
export const ButtonAvatarInputImageNode: Story = {
  name: "Button/Avatar/Input/Image/Node",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Skeleton cho Button, Avatar, Input, Image và Node." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Contains sub component */
export const ContainsSubComponent: Story = {
  name: "Contains sub component",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Skeleton chứa component con." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** List */
export const List: Story = {
  name: "List",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng skeleton trong component list." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Skeleton bằng cách truyền object hoặc function qua `classNames` và `styles`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}
