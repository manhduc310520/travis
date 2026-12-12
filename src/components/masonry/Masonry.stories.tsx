// Docs page and examples: masonry. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/responsive"
import Demo1Source from "./demo/responsive.tsx?raw"
import Demo2 from "./demo/image"
import Demo2Source from "./demo/image.tsx?raw"
import Demo3 from "./demo/dynamic"
import Demo3Source from "./demo/dynamic.tsx?raw"
import Demo4 from "./demo/style-class"
import Demo4Source from "./demo/style-class.tsx?raw"
import Demo5 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />

      <DocMarkdown>{vi ? "Component bố cục masonry để hiển thị nội dung có chiều cao khác nhau.\n\n## Khi nào dùng\n\n- Khi hiển thị ảnh hoặc card có chiều cao không đều\n- Khi cần phân bổ đều nội dung vào các cột\n- Khi số cột cần thay đổi theo kích thước màn hình (responsive)\n\n## Ví dụ" : "A masonry layout component for displaying content with different heights.\n\n## When To Use\n\n- When displaying images or cards with irregular heights\n- When content needs to be evenly distributed in columns\n- When column count needs to be responsive\n\n## Examples"}</DocMarkdown>
      <DemoBox id="masonry-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản. Đặt số cột bằng `columns` và khoảng cách bằng `gutter`." : "Basic usage. Set number of columns with `columns` and spacing with `gutter`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="masonry-demo-responsive" title="Responsive" of={Responsive} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bố cục responsive thích ứng với các độ rộng màn hình khác nhau. Dùng `columns` để chỉ định số cột ở từng breakpoint, và `gutter` để điều chỉnh khoảng cách giữa các item." : "Responsive layout adapts to different screen widths. Use `columns` to specify the number of columns at different breakpoints, and `gutter` to adjust spacing between items."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="masonry-demo-image" title="Image" of={Image} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tự động điều chỉnh chiều cao ảnh khi ảnh tải xong." : "Dynamically adjust the height of images as they load."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="masonry-demo-dynamic" title="Dynamic" of={Dynamic} code={Demo3Source}>
        <DocMarkdown>{vi ? "Minh hoạ cách bố cục masonry cập nhật động. Dùng `item.column` để giữ item đúng vị trí." : "Demonstrate how masonry layout updates dynamically. Use `item.column` to keep items in place."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="masonry-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo4Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Masonry bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Masonry by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n## Masonry\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| columns | Số cột, có thể là giá trị cố định hoặc cấu hình responsive | `number \\| { xs?: number; sm?: number; md?: number }` | `3` | × |\n| fresh | Có liên tục theo dõi thay đổi kích thước của các item con hay không | `boolean` | `false` | × |\n| gutter | Khoảng cách, có thể là giá trị cố định, cấu hình responsive, hoặc cấu hình riêng cho khoảng cách ngang và dọc | [Gap](#gap) \\| \\[[Gap](#gap), [Gap](#gap)\\] | `0` | × |\n| items | Các item của Masonry | [MasonryItem](#masonryitem)[] | - | × |\n| itemRender | Hàm render item tuỳ chỉnh | `(item: MasonryItem) => React.ReactNode` | - | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onLayoutChange | Hàm callback khi thứ tự cột thay đổi | `({ key: React.Key; column: number }[]) => void` | - | × |\n\n### MasonryItem\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| children | Nội dung hiển thị tuỳ chỉnh, được ưu tiên hơn `itemRender` | `React.ReactNode` | - |\n| column | Chỉ định cột mà item thuộc về | `number` | - |\n| data | Lưu trữ dữ liệu tuỳ chỉnh | `T` | - |\n| height | Chiều cao của item | `number` | - |\n| key | Định danh duy nhất của item | `string` \\| `number` | - |\n\n### Gap\n\n`Gap` biểu diễn khoảng cách giữa các item. Có thể là giá trị cố định hoặc cấu hình responsive.\n\n" : "## API\n\n## Masonry\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| columns | Number of columns, can be a fixed value or a responsive configuration | `number \\| { xs?: number; sm?: number; md?: number }` | `3` | × |\n| fresh | Whether to continuously monitor the size changes of child items | `boolean` | `false` | × |\n| gutter | Spacing, can be a fixed value, responsive configuration, or a configuration for horizontal and vertical spacing | [Gap](#gap) \\| \\[[Gap](#gap), [Gap](#gap)\\] | `0` | × |\n| items | Masonry items | [MasonryItem](#masonryitem)[] | - | × |\n| itemRender | Custom item rendering function | `(item: MasonryItem) => React.ReactNode` | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onLayoutChange | Callback for column sorting changes | `({ key: React.Key; column: number }[]) => void` | - | × |\n\n### MasonryItem\n\n| Property | Description | Type | Default Value |\n| --- | --- | --- | --- |\n| children | Custom display content, takes precedence over `itemRender` | `React.ReactNode` | - |\n| column | Specifies the column to which the item belongs | `number` | - |\n| data | Custom data storage | `T` | - |\n| height | Height of the item | `number` | - |\n| key | Unique identifier for the item | `string` \\| `number` | - |\n\n### Gap\n\n`Gap` represents the spacing between items. It can either be a fixed value or a responsive configuration.\n\n", "```ts\ntype Gap = undefined | number | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl', number>>;\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo5 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Masonry" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Layout/Masonry",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "" } },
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
      description: { story: "Cách dùng cơ bản. Đặt số cột bằng `columns` và khoảng cách bằng `gutter`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Responsive */
export const Responsive: Story = {
  name: "Responsive",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bố cục responsive thích ứng với các độ rộng màn hình khác nhau. Dùng `columns` để chỉ định số cột ở từng breakpoint, và `gutter` để điều chỉnh khoảng cách giữa các item." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Image */
export const Image: Story = {
  name: "Image",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tự động điều chỉnh chiều cao ảnh khi ảnh tải xong." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Dynamic */
export const Dynamic: Story = {
  name: "Dynamic",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Minh hoạ cách bố cục masonry cập nhật động. Dùng `item.column` để giữ item đúng vị trí." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Masonry bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}
