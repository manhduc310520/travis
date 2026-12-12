// Docs page and examples: listy. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/virtual"
import Demo1Source from "./demo/virtual.tsx?raw"
import Demo2 from "./demo/group"
import Demo2Source from "./demo/group.tsx?raw"
import Demo3 from "./demo/rich"
import Demo3Source from "./demo/rich.tsx?raw"
import Demo4 from "./demo/drag-sorting"
import Demo4Source from "./demo/drag-sorting.tsx?raw"
import Demo5 from "./demo/infinite"
import Demo5Source from "./demo/infinite.tsx?raw"
import Demo6 from "./demo/style-class"
import Demo6Source from "./demo/style-class.tsx?raw"
import Demo7 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Danh sách hiệu năng cao, hỗ trợ nhóm và có thể ảo hoá các tập dữ liệu dài." : "A high-performance list that supports grouping and can virtualize long data sets."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần render danh sách dài mà không phải trả chi phí mount từng dòng — bật `virtual` để chỉ render các dòng đang nhìn thấy.\n- Khi danh sách cần các nhóm có header dính (sticky).\n- Khi cần điều khiển trực tiếp vị trí cuộn (nhảy tới một mục, một nhóm hoặc một độ lệch pixel).\n\n## Ví dụ" : "## When To Use\n\n- When you need to render a long list without paying the cost of mounting every row — enable `virtual` to render only the rows in view.\n- When the list needs grouped sections with sticky headers.\n- When you need imperative control over scroll position (jump to an item, a group, or a pixel offset).\n\n## Examples"}</DocMarkdown>
      <DemoBox id="listy-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Ví dụ cơ bản." : "Basic example."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="listy-demo-virtual" title="Virtual scrolling" of={VirtualScrolling} code={Demo1Source}>
        <DocMarkdown>{vi ? "Danh sách dài 10,000 dòng. Đặt `virtual` và `height` để bật cuộn ảo, chỉ các dòng đang nhìn thấy được render." : "A long list of 10,000 rows. Set `virtual` and `height` to enable virtual scrolling, so only the rows in view are rendered."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="listy-demo-group" title="Grouping and sticky headers" of={GroupingAndStickyHeaders} code={Demo2Source}>
        <DocMarkdown>{vi ? "Dùng `group` để suy ra khoá nhóm từ mỗi mục và render header nhóm. Khi bật `sticky`, header nhóm hiện tại sẽ dính ở trên cùng khi cuộn." : "Use `group` to derive a group key from each item and render group headers. With `sticky` enabled, the current group header sticks to the top while scrolling."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="listy-demo-rich" title="Rich content" of={RichContent} code={Demo3Source}>
        <DocMarkdown>{vi ? "`itemRender` có thể render nội dung phong phú tuỳ ý, và các dòng không cần có cùng chiều cao." : "`itemRender` can render arbitrarily rich content, and rows do not need the same height."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="listy-demo-drag-sorting" title="Drag sorting" of={DragSorting} code={Demo4Source}>
        <DocMarkdown>{vi ? "Triển khai kéo thả sắp xếp cho các mục trong danh sách bằng cách tích hợp thư viện bên thứ ba [dnd-kit](https://github.com/clauderic/dnd-kit)." : "Implement drag sorting for list items by integrating the third-party library [dnd-kit](https://github.com/clauderic/dnd-kit)."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/modifiers</code>, <code>@dnd-kit/sortable</code>, <code>@dnd-kit/utilities</code></p>
      </DemoBox>
      <DemoBox id="listy-demo-infinite" title="Infinite loading" of={InfiniteLoading} code={Demo5Source}>
        <DocMarkdown>{vi ? "Phát hiện trong `onScroll` khi danh sách sắp chạm đáy, rồi tải trang tiếp theo theo nhu cầu để cuộn vô tận. Kết hợp với `virtual`, chỉ các dòng đang nhìn thấy được render dù dữ liệu tích tụ nhiều đến đâu." : "Detect in `onScroll` that the list is about to reach the bottom, then load the next page on demand for endless scrolling. Combined with `virtual`, only the rows in view are rendered no matter how much data piles up."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="listy-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo6Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh style [semantic DOM](#semantic-dom) của Listy bằng `classNames` và `styles`." : "Customize the [semantic DOM](#semantic-dom) styles of Listy with `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tên class semantic | `{ root?, item?, groupHeader? }` | - | ✓ |\n| group | Cấu hình nhóm, xem [Group](#group) bên dưới | `Group<T, K>` | - | × |\n| height | Chiều cao của container cuộn; nội dung sẽ cuộn khi bị tràn | number | - | × |\n| itemRender | Render một dòng | `(item: T, index: number) => ReactNode` | - | × |\n| items | Nguồn dữ liệu của danh sách | `T[]` | `[]` | × |\n| rowKey | Key duy nhất của một mục, là tên trường hoặc một hàm getter | `keyof T \\| (item: T) => Key` | - | × |\n| sticky | Header nhóm có dính ở trên cùng hay không | boolean | false | × |\n| styles | Inline style cho từng cấu trúc semantic | `{ root?, item?, groupHeader? }` | - | ✓ |\n| virtual | Có bật cuộn ảo hay không, chỉ render các dòng đang nhìn thấy, yêu cầu `height` | boolean | false | × |\n| onScroll | Hàm xử lý sự kiện cuộn gốc | `React.UIEventHandler<HTMLElement>` | - | × |\n\n### Group\n\n| Thuộc tính | Mô tả | Kiểu |\n| --- | --- | --- |\n| key | Tính khoá nhóm mà một mục thuộc về; các mục có cùng khoá sẽ được gộp vào một nhóm | `(item: T) => K` |\n| title | Render header nhóm; nhận khoá nhóm và các mục của nhóm | `(groupKey: K, items: T[]) => ReactNode` |\n\n### Ref\n\n| Tên | Mô tả | Kiểu |\n| -------- | ----------------------------------------- | ---------------------------------------- |\n| scrollTo | Cuộn tới một vị trí, một mục hoặc một nhóm | `(config?: ListyScrollToConfig) => void` |\n\n`ListyScrollToConfig` là một trong các dạng sau:\n\n| Dạng | Mô tả |\n| ------------------------------- | ----------------------------------------------- |\n| number | Cuộn tới một độ lệch pixel (scrollTop) |\n| `{ top?, left? }` | Cuộn tới một vị trí pixel tuyệt đối |\n| `{ key, align?, offset? }` | Cuộn tới mục có `rowKey` khớp với `key` |\n| `{ groupKey, align?, offset? }` | Cuộn tới header của một nhóm |\n\n`align` là `'top' | 'bottom' | 'auto'`; `offset` là độ lệch pixel bổ sung được áp dụng sau khi căn chỉnh.\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Semantic class names | `{ root?, item?, groupHeader? }` | - | ✓ |\n| group | Grouping config, see [Group](#group) below | `Group<T, K>` | - | × |\n| height | Height of the scroll container; content scrolls when it overflows | number | - | × |\n| itemRender | Render a single row | `(item: T, index: number) => ReactNode` | - | × |\n| items | Data source of the list | `T[]` | `[]` | × |\n| rowKey | Unique key of an item, a field name or a getter | `keyof T \\| (item: T) => Key` | - | × |\n| sticky | Whether group headers stick to the top | boolean | false | × |\n| styles | Semantic inline styles | `{ root?, item?, groupHeader? }` | - | ✓ |\n| virtual | Whether to enable virtual scrolling, rendering only rows in view, requires `height` | boolean | false | × |\n| onScroll | Native scroll event handler | `React.UIEventHandler<HTMLElement>` | - | × |\n\n### Group\n\n| Property | Description | Type |\n| --- | --- | --- |\n| key | Compute the group key an item belongs to; items with the same key are grouped together | `(item: T) => K` |\n| title | Render the group header; receives the group key and its items | `(groupKey: K, items: T[]) => ReactNode` |\n\n### Ref\n\n| Name | Description | Type |\n| -------- | ----------------------------------------- | ---------------------------------------- |\n| scrollTo | Scroll to a position, an item, or a group | `(config?: ListyScrollToConfig) => void` |\n\n`ListyScrollToConfig` is one of:\n\n| Shape | Description |\n| ------------------------------- | ----------------------------------------------- |\n| number | Scroll to a pixel offset (scrollTop) |\n| `{ top?, left? }` | Scroll to an absolute pixel position |\n| `{ key, align?, offset? }` | Scroll to the item whose `rowKey` matches `key` |\n| `{ groupKey, align?, offset? }` | Scroll to a group header |\n\n`align` is `'top' | 'bottom' | 'auto'`; `offset` is an extra pixel offset applied after alignment.\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo7 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Listy" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Listy",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Danh sách hiệu năng cao, hỗ trợ nhóm và có thể ảo hoá các tập dữ liệu dài." } },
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
      description: { story: "Ví dụ cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Virtual scrolling */
export const VirtualScrolling: Story = {
  name: "Virtual scrolling",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Danh sách dài 10,000 dòng. Đặt `virtual` và `height` để bật cuộn ảo, chỉ các dòng đang nhìn thấy được render." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Grouping and sticky headers */
export const GroupingAndStickyHeaders: Story = {
  name: "Grouping and sticky headers",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Dùng `group` để suy ra khoá nhóm từ mỗi mục và render header nhóm. Khi bật `sticky`, header nhóm hiện tại sẽ dính ở trên cùng khi cuộn." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Rich content */
export const RichContent: Story = {
  name: "Rich content",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "`itemRender` có thể render nội dung phong phú tuỳ ý, và các dòng không cần có cùng chiều cao." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Drag sorting */
export const DragSorting: Story = {
  name: "Drag sorting",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Triển khai kéo thả sắp xếp cho các mục trong danh sách bằng cách tích hợp thư viện bên thứ ba [dnd-kit](https://github.com/clauderic/dnd-kit)." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Infinite loading */
export const InfiniteLoading: Story = {
  name: "Infinite loading",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Phát hiện trong `onScroll` khi danh sách sắp chạm đáy, rồi tải trang tiếp theo theo nhu cầu để cuộn vô tận. Kết hợp với `virtual`, chỉ các dòng đang nhìn thấy được render dù dữ liệu tích tụ nhiều đến đâu." },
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
      description: { story: "Tuỳ chỉnh style [semantic DOM](#semantic-dom) của Listy bằng `classNames` và `styles`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}
