// Docs page and examples: pagination. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Pagination } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/align"
import Demo1Source from "./demo/align.tsx?raw"
import Demo2 from "./demo/more"
import Demo2Source from "./demo/more.tsx?raw"
import Demo3 from "./demo/changer"
import Demo3Source from "./demo/changer.tsx?raw"
import Demo4 from "./demo/jump"
import Demo4Source from "./demo/jump.tsx?raw"
import Demo5 from "./demo/mini"
import Demo5Source from "./demo/mini.tsx?raw"
import Demo6 from "./demo/simple"
import Demo6Source from "./demo/simple.tsx?raw"
import Demo7 from "./demo/controlled"
import Demo7Source from "./demo/controlled.tsx?raw"
import Demo8 from "./demo/total"
import Demo8Source from "./demo/total.tsx?raw"
import Demo9 from "./demo/all"
import Demo9Source from "./demo/all.tsx?raw"
import Demo10 from "./demo/itemRender"
import Demo10Source from "./demo/itemRender.tsx?raw"
import Demo11 from "./demo/components"
import Demo11Source from "./demo/components.tsx?raw"
import Demo12 from "./demo/style-class"
import Demo12Source from "./demo/style-class.tsx?raw"
import Demo13 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"align":{"description":"Căn chỉnh"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function"},"components":{"description":"Tuỳ chỉnh các component bên trong"},"current":{"description":"Số trang hiện tại"},"defaultCurrent":{"description":"Số trang ban đầu mặc định"},"defaultPageSize":{"description":"Số mục dữ liệu mỗi trang mặc định"},"disabled":{"description":"Vô hiệu hoá phân trang"},"hideOnSinglePage":{"description":"Có ẩn bộ phân trang khi chỉ có một trang hay không"},"itemRender":{"description":"Tuỳ chỉnh innerHTML của mục"},"pageSize":{"description":"Số mục dữ liệu mỗi trang"},"pageSizeOptions":{"description":"Chỉ định các lựa chọn của sizeChanger"},"responsive":{"description":"Nếu không chỉ định `size`, `Pagination` sẽ đổi kích thước theo chiều rộng của cửa sổ"},"showLessItems":{"description":"Hiển thị ít mục trang hơn"},"showQuickJumper":{"description":"Xác định có thể chuyển thẳng đến một trang hay không"},"showSizeChanger":{"description":"Xác định có hiển thị select `pageSize` hay không"},"showTitle":{"description":"Hiển thị title của mục trang"},"showTotal":{"description":"Hiển thị tổng số và phạm vi"},"simple":{"description":"Có dùng chế độ đơn giản hay không"},"size":{"description":"Kích thước component"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function"},"total":{"description":"Tổng số mục dữ liệu"},"totalBoundaryShowSizeChanger":{"description":"Khi `total` lớn hơn giá trị này, `showSizeChanger` sẽ là true"},"onChange":{"description":"Được gọi khi số trang hoặc `pageSize` thay đổi, nhận số trang và pageSize mới làm tham số"},"onShowSizeChange":{"description":"Được gọi khi `pageSize` thay đổi"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Một danh sách dài có thể được chia thành nhiều trang, mỗi lần chỉ tải một trang." : "A long list can be divided into several pages, and only one page will be loaded at a time."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi việc tải/render toàn bộ các mục mất nhiều thời gian.\n- Khi muốn duyệt dữ liệu bằng cách chuyển qua từng trang.\n\n## Ví dụ" : "## When To Use\n\n- When it will take a long time to load/render all items.\n- If you want to browse the data by navigating through pages.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="pagination-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Phân trang cơ bản." : "Basic pagination."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-align" title="Align" of={Align} code={Demo1Source}>
      </DemoBox>
      <DemoBox id="pagination-demo-more" title="More" of={More} code={Demo2Source}>
        <DocMarkdown>{vi ? "Nhiều trang hơn." : "More pages."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-changer" title="Changer" of={Changer} code={Demo3Source}>
        <DocMarkdown>{vi ? "Thay đổi `pageSize`." : "Change `pageSize`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-jump" title="Jumper" of={Jumper} code={Demo4Source}>
        <DocMarkdown>{vi ? "Chuyển thẳng đến một trang." : "Jump to a page directly."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-mini" title="Size" of={Size} code={Demo5Source}>
        <DocMarkdown>{vi ? "Phân trang cỡ nhỏ và cỡ lớn." : "Small and large size pagination."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-simple" title="Simple mode" of={SimpleMode} code={Demo6Source}>
        <DocMarkdown>{vi ? "Chế độ đơn giản." : "Simple mode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-controlled" title="Controlled" of={Controlled} code={Demo7Source}>
        <DocMarkdown>{vi ? "Số trang được điều khiển." : "Controlled page number."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-total" title="Total number" of={TotalNumber} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bạn có thể hiển thị tổng số dữ liệu bằng cách đặt `showTotal`." : "You can show the total number of data by setting `showTotal`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-all" title="Show All" of={ShowAll} code={Demo9Source}>
        <DocMarkdown>{vi ? "Hiển thị tất cả các prop đã cấu hình." : "Show all configured prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-itemrender" title="Prev and next" of={PrevAndNext} code={Demo10Source}>
        <DocMarkdown>{vi ? "Dùng liên kết văn bản cho nút trước và sau." : "Use text link for prev and next button."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-components" title="Custom component" of={CustomComponent} code={Demo11Source}>
        <DocMarkdown>{vi ? "Thay thế bộ đổi số dòng mỗi trang bằng `components`." : "Replace the page size changer with `components`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="pagination-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo12Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Pagination bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Pagination by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{["## API\n\n", "```jsx\n<Pagination onChange={onChange} total={50} />\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| align | Căn chỉnh | start \\| center \\| end | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| components | Tuỳ chỉnh các component bên trong | { sizeChanger?: React.ComponentType } | - | × |\n| current | Số trang hiện tại | number | - | × |\n| defaultCurrent | Số trang ban đầu mặc định | number | 1 | × |\n| defaultPageSize | Số mục dữ liệu mỗi trang mặc định | number | 10 | × |\n| disabled | Vô hiệu hoá phân trang | boolean | - | × |\n| hideOnSinglePage | Có ẩn bộ phân trang khi chỉ có một trang hay không | boolean | false | × |\n| itemRender | Tuỳ chỉnh innerHTML của mục | (page, type: 'page' \\| 'prev' \\| 'next', originalElement) => React.ReactNode | - | × |\n| pageSize | Số mục dữ liệu mỗi trang | number | - | × |\n| pageSizeOptions | Chỉ định các lựa chọn của sizeChanger | number\\[] | \\[`10`, `20`, `50`, `100`] | × |\n| responsive | Nếu không chỉ định `size`, `Pagination` sẽ đổi kích thước theo chiều rộng của cửa sổ | boolean | - | × |\n| showLessItems | Hiển thị ít mục trang hơn | boolean | false | × |\n| showQuickJumper | Xác định có thể chuyển thẳng đến một trang hay không | boolean \\| { goButton: ReactNode } | false | × |\n| showSizeChanger | Xác định có hiển thị select `pageSize` hay không | boolean \\| SelectProps | - | ✓ |\n| showTitle | Hiển thị title của mục trang | boolean | true | × |\n| showTotal | Hiển thị tổng số và phạm vi | function(total, range) | - | × |\n| simple | Có dùng chế độ đơn giản hay không | boolean \\| { readOnly?: boolean } | - | × |\n| size | Kích thước component | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| total | Tổng số mục dữ liệu | number | 0 | × |\n| totalBoundaryShowSizeChanger | Khi `total` lớn hơn giá trị này, `showSizeChanger` sẽ là true | number | 50 | ✓ |\n| onChange | Được gọi khi số trang hoặc `pageSize` thay đổi, nhận số trang và pageSize mới làm tham số | function(page, pageSize) | - | × |\n| onShowSizeChange | Được gọi khi `pageSize` thay đổi | function(current, size) | - | × |\n\n## Semantic DOM" : "\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| align | Align | start \\| center \\| end | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| components | Customize internal components | { sizeChanger?: React.ComponentType } | - | × |\n| current | Current page number | number | - | × |\n| defaultCurrent | Default initial page number | number | 1 | × |\n| defaultPageSize | Default number of data items per page | number | 10 | × |\n| disabled | Disable pagination | boolean | - | × |\n| hideOnSinglePage | Whether to hide pager on single page | boolean | false | × |\n| itemRender | To customize item's innerHTML | (page, type: 'page' \\| 'prev' \\| 'next', originalElement) => React.ReactNode | - | × |\n| pageSize | Number of data items per page | number | - | × |\n| pageSizeOptions | Specify the sizeChanger options | number\\[] | \\[`10`, `20`, `50`, `100`] | × |\n| responsive | If `size` is not specified, `Pagination` would resize according to the width of the window | boolean | - | × |\n| showLessItems | Show less page items | boolean | false | × |\n| showQuickJumper | Determine whether you can jump to pages directly | boolean \\| { goButton: ReactNode } | false | × |\n| showSizeChanger | Determine whether to show `pageSize` select | boolean \\| SelectProps | - | ✓ |\n| showTitle | Show page item's title | boolean | true | × |\n| showTotal | To display the total number and range | function(total, range) | - | × |\n| simple | Whether to use simple mode | boolean \\| { readOnly?: boolean } | - | × |\n| size | Component size | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| total | Total number of data items | number | 0 | × |\n| totalBoundaryShowSizeChanger | When `total` larger than it, `showSizeChanger` will be true | number | 50 | ✓ |\n| onChange | Called when the page number or `pageSize` is changed, and it takes the resulting page number and pageSize as its arguments | function(page, pageSize) | - | × |\n| onShowSizeChange | Called when `pageSize` is changed | function(current, size) | - | × |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Pagination" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Navigation/Pagination",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Một danh sách dài có thể được chia thành nhiều trang, mỗi lần chỉ tải một trang." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"total":50},
  argTypes: {"align":{"description":"Align","table":{"type":{"summary":"start | center | end"}},"control":false},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"components":{"description":"Customize internal components","table":{"type":{"summary":"{ sizeChanger?: React.ComponentType }"}},"control":{"type":"object"}},"current":{"description":"Current page number","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"defaultCurrent":{"description":"Default initial page number","table":{"type":{"summary":"number"},"defaultValue":{"summary":"1"}},"control":{"type":"number"}},"defaultPageSize":{"description":"Default number of data items per page","table":{"type":{"summary":"number"},"defaultValue":{"summary":"10"}},"control":{"type":"number"}},"disabled":{"description":"Disable pagination","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"hideOnSinglePage":{"description":"Whether to hide pager on single page","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"itemRender":{"description":"To customize item's innerHTML","table":{"type":{"summary":"(page, type: 'page' | 'prev' | 'next', originalElement) => React.ReactNode"}},"control":false},"pageSize":{"description":"Number of data items per page","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"pageSizeOptions":{"description":"Specify the sizeChanger options","table":{"type":{"summary":"number[]"},"defaultValue":{"summary":"[10, 20, 50, 100]"}},"control":{"type":"object"}},"responsive":{"description":"If `size` is not specified, `Pagination` would resize according to the width of the window","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"showLessItems":{"description":"Show less page items","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"showQuickJumper":{"description":"Determine whether you can jump to pages directly","table":{"type":{"summary":"boolean | { goButton: ReactNode }"},"defaultValue":{"summary":"false"}},"control":{"type":"object"}},"showSizeChanger":{"description":"Determine whether to show `pageSize` select","table":{"type":{"summary":"boolean | SelectProps"}},"control":false},"showTitle":{"description":"Show page item's title","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"showTotal":{"description":"To display the total number and range","table":{"type":{"summary":"function(total, range)"}},"control":false},"simple":{"description":"Whether to use simple mode","table":{"type":{"summary":"boolean | { readOnly?: boolean }"}},"control":{"type":"object"}},"size":{"description":"Component size","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false},"total":{"description":"Total number of data items","table":{"type":{"summary":"number"},"defaultValue":{"summary":"0"}},"control":{"type":"number"}},"totalBoundaryShowSizeChanger":{"description":"When `total` larger than it, `showSizeChanger` will be true","table":{"type":{"summary":"number"},"defaultValue":{"summary":"50"}},"control":{"type":"number"}},"onChange":{"description":"Called when the page number or `pageSize` is changed, and it takes the resulting page number and pageSize as its arguments","table":{"type":{"summary":"function(page, pageSize)"}},"action":"onChange"},"onShowSizeChange":{"description":"Called when `pageSize` is changed","table":{"type":{"summary":"function(current, size)"}},"action":"onShowSizeChange"}},
  render: (args) => <Pagination {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Pagination, 'Pagination']]).get(el.type) ?? 'Component'),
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
      description: { story: "Phân trang cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Align */
export const Align: Story = {
  name: "Align",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "" },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** More */
export const More: Story = {
  name: "More",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Nhiều trang hơn." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Changer */
export const Changer: Story = {
  name: "Changer",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Thay đổi `pageSize`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Jumper */
export const Jumper: Story = {
  name: "Jumper",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Chuyển thẳng đến một trang." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Phân trang cỡ nhỏ và cỡ lớn." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Simple mode */
export const SimpleMode: Story = {
  name: "Simple mode",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Chế độ đơn giản." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Controlled */
export const Controlled: Story = {
  name: "Controlled",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Số trang được điều khiển." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Total number */
export const TotalNumber: Story = {
  name: "Total number",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể hiển thị tổng số dữ liệu bằng cách đặt `showTotal`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Show All */
export const ShowAll: Story = {
  name: "Show All",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị tất cả các prop đã cấu hình." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Prev and next */
export const PrevAndNext: Story = {
  name: "Prev and next",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Dùng liên kết văn bản cho nút trước và sau." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Custom component */
export const CustomComponent: Story = {
  name: "Custom component",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Thay thế bộ đổi số dòng mỗi trang bằng `components`." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Pagination bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
