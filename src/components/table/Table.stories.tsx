// Docs page and examples: table. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Table } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/jsx"
import Demo1Source from "./demo/jsx.tsx?raw"
import Demo2 from "./demo/row-selection"
import Demo2Source from "./demo/row-selection.tsx?raw"
import Demo3 from "./demo/row-selection-and-operation"
import Demo3Source from "./demo/row-selection-and-operation.tsx?raw"
import Demo4 from "./demo/row-selection-custom"
import Demo4Source from "./demo/row-selection-custom.tsx?raw"
import Demo5 from "./demo/head"
import Demo5Source from "./demo/head.tsx?raw"
import Demo6 from "./demo/filter-in-tree"
import Demo6Source from "./demo/filter-in-tree.tsx?raw"
import Demo7 from "./demo/filter-search"
import Demo7Source from "./demo/filter-search.tsx?raw"
import Demo8 from "./demo/multiple-sorter"
import Demo8Source from "./demo/multiple-sorter.tsx?raw"
import Demo9 from "./demo/reset-filter"
import Demo9Source from "./demo/reset-filter.tsx?raw"
import Demo10 from "./demo/custom-filter-panel"
import Demo10Source from "./demo/custom-filter-panel.tsx?raw"
import Demo11 from "./demo/ajax"
import Demo11Source from "./demo/ajax.tsx?raw"
import Demo12 from "./demo/size"
import Demo12Source from "./demo/size.tsx?raw"
import Demo13 from "./demo/bordered"
import Demo13Source from "./demo/bordered.tsx?raw"
import Demo14 from "./demo/expand"
import Demo14Source from "./demo/expand.tsx?raw"
import Demo15 from "./demo/order-column"
import Demo15Source from "./demo/order-column.tsx?raw"
import Demo16 from "./demo/colspan-rowspan"
import Demo16Source from "./demo/colspan-rowspan.tsx?raw"
import Demo17 from "./demo/tree-data"
import Demo17Source from "./demo/tree-data.tsx?raw"
import Demo18 from "./demo/fixed-header"
import Demo18Source from "./demo/fixed-header.tsx?raw"
import Demo19 from "./demo/auto-height"
import Demo19Source from "./demo/auto-height.tsx?raw"
import Demo20 from "./demo/fixed-columns"
import Demo20Source from "./demo/fixed-columns.tsx?raw"
import Demo21 from "./demo/fixed-gapped-columns"
import Demo21Source from "./demo/fixed-gapped-columns.tsx?raw"
import Demo22 from "./demo/fixed-columns-header"
import Demo22Source from "./demo/fixed-columns-header.tsx?raw"
import Demo23 from "./demo/hidden-columns"
import Demo23Source from "./demo/hidden-columns.tsx?raw"
import Demo24 from "./demo/grouping-columns"
import Demo24Source from "./demo/grouping-columns.tsx?raw"
import Demo25 from "./demo/edit-cell"
import Demo25Source from "./demo/edit-cell.tsx?raw"
import Demo26 from "./demo/edit-row"
import Demo26Source from "./demo/edit-row.tsx?raw"
import Demo27 from "./demo/nested-table"
import Demo27Source from "./demo/nested-table.tsx?raw"
import Demo28 from "./demo/drag-sorting"
import Demo28Source from "./demo/drag-sorting.tsx?raw"
import Demo29 from "./demo/drag-column-sorting"
import Demo29Source from "./demo/drag-column-sorting.tsx?raw"
import Demo30 from "./demo/drag-sorting-handler"
import Demo30Source from "./demo/drag-sorting-handler.tsx?raw"
import Demo31 from "./demo/ellipsis"
import Demo31Source from "./demo/ellipsis.tsx?raw"
import Demo32 from "./demo/column-defaults"
import Demo32Source from "./demo/column-defaults.tsx?raw"
import Demo33 from "./demo/ellipsis-custom-tooltip"
import Demo33Source from "./demo/ellipsis-custom-tooltip.tsx?raw"
import Demo34 from "./demo/custom-empty"
import Demo34Source from "./demo/custom-empty.tsx?raw"
import Demo35 from "./demo/summary"
import Demo35Source from "./demo/summary.tsx?raw"
import Demo36 from "./demo/virtual-list"
import Demo36Source from "./demo/virtual-list.tsx?raw"
import Demo37 from "./demo/responsive"
import Demo37Source from "./demo/responsive.tsx?raw"
import Demo38 from "./demo/pagination"
import Demo38Source from "./demo/pagination.tsx?raw"
import Demo39 from "./demo/sticky"
import Demo39Source from "./demo/sticky.tsx?raw"
import Demo40 from "./demo/dynamic-settings"
import Demo40Source from "./demo/dynamic-settings.tsx?raw"
import Demo41 from "./demo/style-class"
import Demo41Source from "./demo/style-class.tsx?raw"
import Demo42 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"bordered":{"description":"Có hiển thị viền cho toàn bộ bảng hay không"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"column":{"description":"Các props dùng chung áp dụng cho các cột khi cột đó không tự định nghĩa cùng thuộc tính"},"columns":{"description":"Các cột của bảng"},"components":{"description":"Ghi đè các phần tử mặc định của bảng"},"dataSource":{"description":"Mảng các bản ghi dữ liệu cần hiển thị"},"expandable":{"description":"Cấu hình nội dung mở rộng"},"footer":{"description":"Hàm render footer của bảng"},"getPopupContainer":{"description":"Container render của các dropdown trong bảng"},"loading":{"description":"Trạng thái đang tải của bảng"},"locale":{"description":"Các văn bản i18n gồm lọc, sắp xếp, văn bản rỗng, v.v."},"pagination":{"description":"Cấu hình phân trang. Bạn có thể tham khảo [cấu hình](#pagination) phân trang của bảng hoặc tài liệu `pagination` đầy đủ, đặt là `false` để ẩn"},"rowClassName":{"description":"className của hàng"},"rowKey":{"description":"Key duy nhất của hàng, có thể là string hoặc hàm trả về string"},"rowSelection":{"description":"[Cấu hình](#rowselection) chọn hàng"},"rowHoverable":{"description":"Hiệu ứng hover của hàng"},"scroll":{"description":"Bảng có cuộn được hay không, [cấu hình](#scroll)"},"showHeader":{"description":"Có hiển thị header của bảng hay không"},"showSorterTooltip":{"description":"Header hiển thị tooltip hướng sắp xếp tiếp theo. Nếu kiểu là object, nó sẽ được đặt làm thuộc tính của Tooltip"},"size":{"description":"Kích thước của bảng"},"sortDirections":{"description":"Các cách sắp xếp được hỗ trợ, có thể là `ascend`, `descend`"},"sticky":{"description":"Đặt header và thanh cuộn dính (sticky)"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"summary":{"description":"Nội dung tổng kết"},"tableLayout":{"description":"Thuộc tính [table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout) của phần tử table","defaultValue":"- / fixed khi cố định header / cột, hoặc khi dùng column.ellipsis"},"title":{"description":"Hàm render tiêu đề của bảng"},"virtual":{"description":"Hỗ trợ danh sách ảo"},"onChange":{"description":"Hàm callback được gọi khi phân trang, bộ lọc hoặc sorter thay đổi"},"onHeaderRow":{"description":"Đặt props cho từng hàng header"},"onRow":{"description":"Đặt props cho từng hàng"},"onScroll":{"description":"Được kích hoạt khi cuộn phần body của bảng. Lưu ý khi dùng `virtual`, chỉ cuộn dọc mới kích hoạt sự kiện"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Bảng hiển thị dữ liệu theo các hàng." : "A table displays rows of data."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{[vi ? "## Khi nào dùng\n\n- Để hiển thị một tập dữ liệu có cấu trúc.\n- Để sắp xếp, tìm kiếm, phân trang, lọc dữ liệu.\n\n## Cách dùng\n\nChỉ định `dataSource` của Table là một mảng dữ liệu.\n\n" : "## When To Use\n\n- To display a collection of structured data.\n- To sort, search, paginate, filter data.\n\n## How To Use\n\nSpecify `dataSource` of Table as an array of data.\n\n", "```jsx\nconst dataSource = [\n  {\n    key: '1',\n    name: 'Mike',\n    age: 32,\n    address: '10 Downing Street',\n  },\n  {\n    key: '2',\n    name: 'John',\n    age: 42,\n    address: '10 Downing Street',\n  },\n];\n\nconst columns = [\n  {\n    title: 'Name',\n    dataIndex: 'name',\n    key: 'name',\n  },\n  {\n    title: 'Age',\n    dataIndex: 'age',\n    key: 'age',\n  },\n  {\n    title: 'Address',\n    dataIndex: 'address',\n    key: 'address',\n  },\n];\n\n<Table dataSource={dataSource} columns={columns} />;\n```", vi ? "\n\n## Ví dụ" : "\n\n## Examples"].join('')}</DocMarkdown>
      <DemoBox id="table-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Bảng đơn giản kèm các thao tác." : "Simple table with actions."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-jsx" title="JSX style API" of={JSXStyleAPI} code={Demo1Source}>
        <DocMarkdown>{vi ? "Dùng API kiểu JSX\n\n> Vì đây chỉ là cú pháp rút gọn cho prop `columns`, bạn không thể kết hợp `Column` và `ColumnGroup` với các component khác." : "Using JSX style API\n\n> Since this is just a syntax sugar for the prop `columns`, you can't compose `Column` and `ColumnGroup` with other Components."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-row-selection" title="selection" of={Selection} code={Demo2Source}>
        <DocMarkdown>{vi ? "Có thể chọn hàng bằng cách biến cột đầu tiên thành cột chọn. Bạn có thể dùng `rowSelection.type` để đặt kiểu chọn. Mặc định là `checkbox`.\n\n> Theo mặc định, việc chọn xảy ra khi nhấn vào checkbox." : "Rows can be selectable by making first column as a selectable column. You can use `rowSelection.type` to set selection type. Default is `checkbox`.\n\n> selection happens when clicking checkbox by default."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-row-selection-and-operation" title="Selection and operation" of={SelectionAndOperation} code={Demo3Source}>
        <DocMarkdown>{vi ? "Để thực hiện thao tác và xoá lựa chọn sau khi chọn một số hàng, hãy dùng `rowSelection.selectedRowKeys` để điều khiển các hàng được chọn." : "To perform operations and clear selections after selecting some rows, use `rowSelection.selectedRowKeys` to control selected rows."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-row-selection-custom" title="Custom selection" of={CustomSelection} code={Demo4Source}>
        <DocMarkdown>{vi ? "Dùng `rowSelection.selections` để tuỳ chỉnh các lựa chọn, mặc định không có dropdown chọn, đặt là `true` để hiển thị các lựa chọn mặc định." : "Use `rowSelection.selections` custom selections, default no select dropdown, show default selections via setting to `true`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-head" title="Filter and sorter" of={FilterAndSorter} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng `filters` để tạo menu lọc trong các cột, `onFilter` để xác định kết quả lọc, `filterMultiple` để cho biết chọn nhiều hay chọn một, `filterOnClose` để chỉ định có kích hoạt lọc khi menu lọc đóng hay không.\n\nDùng `defaultFilteredValue` để một cột được lọc theo mặc định.\n\nDùng `sorter` để cột có thể sắp xếp. `sorter` có thể là một hàm dạng `sorter: function(rowA, rowB) { ... }` để sắp xếp dữ liệu ở local.\n\n`sortDirections: ['ascend', 'descend']` định nghĩa các cách sắp xếp khả dụng cho từng cột, khi đặt trên props của table thì có hiệu lực với mọi cột. Bạn có thể đặt là `['ascend', 'descend', 'ascend']` để sorter không quay về trạng thái mặc định.\n\nDùng `defaultSortOrder` để một cột được sắp xếp theo mặc định.\n\nNếu `sortOrder` hoặc `defaultSortOrder` được chỉ định với giá trị `ascend` hoặc `descend`, bạn có thể truy cập giá trị này bên trong hàm truyền cho `sorter` như đã nêu ở trên. Hàm đó có thể có dạng: `function(a, b, sortOrder) { ... }`." : "Use `filters` to generate filter menu in columns, `onFilter` to determine filtered result, and `filterMultiple` to indicate whether it's multiple or single selection, `filterOnClose` to specify whether to trigger filter when the filter menu closes.\n\nUse `defaultFilteredValue` to make a column filtered by default.\n\nUse `sorter` to make a column sortable. `sorter` can be a function of the type `sorter: function(rowA, rowB) { ... }` for sorting data locally.\n\n`sortDirections: ['ascend', 'descend']` defines available sort methods for each columns, effective for all columns when set on table props. You can set as `['ascend', 'descend', 'ascend']` to prevent sorter back to default status.\n\nUse `defaultSortOrder` to make a column sorted by default.\n\nIf a `sortOrder` or `defaultSortOrder` is specified with the value `ascend` or `descend`, you can access this value from within the function passed to the `sorter` as explained above. Such a function can take the form: `function(a, b, sortOrder) { ... }`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-filter-in-tree" title="Filter in Tree" of={FilterInTree} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng `filterMode` để đổi giao diện lọc mặc định, các tuỳ chọn: `menu` (mặc định) và `tree`.\n\n> `filterSearch` dùng để cho phép tìm kiếm trong các mục của dropdown lọc." : "You can use `filterMode` to change default filter interface, options: `menu`(default) and `tree`.\n\n> `filterSearch` is used for making filter dropdown items searchable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-filter-search" title="Filter search" of={FilterSearch} code={Demo7Source}>
        <DocMarkdown>{vi ? "`filterSearch` dùng để bật tìm kiếm trong các mục lọc, và bạn có thể đặt phương thức lọc tuỳ chỉnh qua `filterSearch:(input, record) => boolean`." : "`filterSearch` is used to enable search of filter items, and you can set a custom filter method through `filterSearch:(input, record) => boolean`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-multiple-sorter" title="Multiple sorter" of={MultipleSorter} code={Demo8Source}>
        <DocMarkdown>{vi ? "`column.sorter` hỗ trợ `multiple` để cấu hình độ ưu tiên của các cột sắp xếp. Dùng `sorter.compare` để tuỳ chỉnh hàm so sánh. Bạn cũng có thể để trống để chỉ dùng phần tương tác." : "`column.sorter` support `multiple` to config the priority of sort columns. Though `sorter.compare` to customize compare function. You can also leave it empty to use the interactive only."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-reset-filter" title="Reset filters and sorters" of={ResetFiltersAndSorters} code={Demo9Source}>
        <DocMarkdown>{vi ? "Điều khiển bộ lọc và sorter bằng `filteredValue` và `sortOrder`.\n\n> 1. Định nghĩa `filteredValue` hoặc `sortOrder` nghĩa là đang ở chế độ controlled.\n> 2. Đảm bảo `sortOrder` chỉ được gán cho một cột.\n> 3. `column.key` là bắt buộc." : "Control filters and sorters by `filteredValue` and `sortOrder`.\n\n> 1. Defining `filteredValue` or `sortOrder` means that it is in the controlled mode.\n> 2. Make sure `sortOrder` is assigned for only one column.\n> 3. `column.key` is required."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-custom-filter-panel" title="Customized filter panel" of={CustomizedFilterPanel} code={Demo10Source}>
        <DocMarkdown>{vi ? "Triển khai ví dụ tìm kiếm cột tuỳ chỉnh qua `filterDropdown`.\n\nThêm tham số kiểu `boolean` là `closeDropdown` vào hàm `clearFilters`. Có đóng menu lọc hay không, mặc định là `true`. Thêm tham số kiểu `boolean` là `confirm` để xoá xem có gửi tuỳ chọn khi lọc hay không. Mặc định là `true`." : "Implement a customized column search example via `filterDropdown`.\n\nAdd the `boolean` type parameter `closeDropdown` to the function `clearFilters`. Whether to close the filter menu is `true` by default. Add the `boolean` type parameter `confirm` to clear whether to submit the option during filtering. The default is `true`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>react-highlight-words</code></p>
      </DemoBox>
      <DemoBox id="table-demo-ajax" title="Ajax" of={Ajax} code={Demo11Source}>
        <DocMarkdown>{vi ? "Ví dụ này cho thấy cách lấy và hiển thị dữ liệu từ server từ xa, và cách triển khai lọc và sắp xếp ở phía server bằng cách gửi các tham số liên quan lên server.\n\nĐặt `rowSelection.preserveSelectedRowKeys` để giữ `key` khi bật chọn hàng.\n\n**Lưu ý: ví dụ này dùng API giả lập chạy ngay trong trang, không gọi máy chủ ngoài.**" : "This example shows how to fetch and present data from a remote server, and how to implement filtering and sorting in server side by sending related parameters to server.\n\nSetting `rowSelection.preserveSelectedRowKeys` to keep the `key` when enable selection.\n\n**Note: this example uses a mock API that runs inside the page, with no outside server.**"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-size" title="size" of={Size} code={Demo12Source}>
        <DocMarkdown>{vi ? "Có hai kích thước bảng gọn: `medium` và `small`. Kích thước `small` chỉ dùng trong Modal." : "There are two compacted table sizes: `medium` and `small`. The `small` size is used in Modals only."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-bordered" title="border, title and footer" of={BorderTitleAndFooter} code={Demo13Source}>
        <DocMarkdown>{vi ? "Thêm viền, tiêu đề và footer cho bảng." : "Add border, title and footer for table."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-expand" title="Expandable Row" of={ExpandableRow} code={Demo14Source}>
        <DocMarkdown>{vi ? "Khi có quá nhiều thông tin cần hiển thị mà bảng không thể hiển thị hết cùng lúc." : "When there's too much information to show and the table can't display all at once."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-order-column" title="Order Specific Column" of={OrderSpecificColumn} code={Demo15Source}>
        <DocMarkdown>{vi ? "Bạn có thể điều khiển thứ tự của cột mở rộng và cột chọn bằng `Table.EXPAND_COLUMN` và `Table.SELECTION_COLUMN`." : "You can control the order of the expand and select columns by using `Table.EXPAND_COLUMN` and `Table.SELECTION_COLUMN`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-colspan-rowspan" title="colSpan and rowSpan" of={ColSpanAndRowSpan} code={Demo16Source}>
        <DocMarkdown>{vi ? "Tiêu đề cột của bảng hỗ trợ `colSpan` được đặt trong `column`.\n\nÔ của bảng hỗ trợ `colSpan` và `rowSpan` được đặt trong object mà onCell trả về. Khi một trong hai được đặt là `0`, ô đó sẽ không được render." : "Table column title supports `colSpan` that set in `column`.\n\nTable cell supports `colSpan` and `rowSpan` that set in onCell return object. When each of them is set to `0`, the cell will not be rendered."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-tree-data" title="Tree data" of={TreeData} code={Demo17Source}>
        <DocMarkdown>{vi ? "Hiển thị dữ liệu dạng cây trong Table khi dataSource có trường khoá `children`, hãy thử tuỳ chỉnh thuộc tính `childrenColumnName` để tránh cấu trúc bảng dạng cây.\n\nBạn có thể điều khiển độ rộng thụt lề bằng cách đặt `indentSize`." : "Display tree structure data in Table when there is field key `children` in dataSource, try to customize `childrenColumnName` property to avoid tree table structure.\n\nYou can control the indent width by setting `indentSize`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-fixed-header" title="Fixed Header" of={FixedHeader} code={Demo18Source}>
        <DocMarkdown>{vi ? "Hiển thị lượng lớn dữ liệu trong vùng có thể cuộn.\n\n> Hãy chỉ định độ rộng của các cột nếu header và ô không thẳng hàng. Nếu độ rộng đã chỉ định không có tác dụng hoặc có khoảng hở giữa các cột, hãy thử để ít nhất một cột không có độ rộng để khớp với bố cục linh hoạt, hoặc đảm bảo không có từ quá dài làm vỡ bố cục bảng." : "Display large amounts of data in scrollable view.\n\n> Specify width of columns if header and cell do not align properly. If specified width is not working or have gutter between columns, please try to leave one column at least without width to fit fluid layout, or make sure no long word to break table layout."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-auto-height" title="Auto height" of={AutoHeight} code={Demo19Source}>
        <DocMarkdown>{vi ? "Bọc Table để nó luôn tự động lấp đầy chiều cao của container." : "Wrap Table to make it always fill the container height automatically."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-fixed-columns" title="Fixed Columns" of={FixedColumns} code={Demo20Source}>
        <DocMarkdown>{vi ? "Để cố định một số cột và cuộn bên trong các cột khác, bạn phải đặt `scroll.x` cùng lúc.\n\n> Hãy chỉ định độ rộng của các cột nếu header và ô không thẳng hàng. Nếu độ rộng đã chỉ định không có tác dụng hoặc có khoảng hở giữa các cột, hãy thử để ít nhất một cột không có độ rộng để khớp với bố cục linh hoạt, hoặc đảm bảo không có từ quá dài làm vỡ bố cục bảng.\n>\n> Nên dùng giá trị cố định lớn hơn độ rộng của bảng cho `scroll.x`. Tổng độ rộng của các cột không cố định không nên lớn hơn `scroll.x`." : "To fix some columns and scroll inside other columns, and you must set `scroll.x` meanwhile.\n\n> Specify the width of columns if header and cell do not align properly. If specified width is not working or have gutter between columns, please try to leave one column at least without width to fit fluid layout, or make sure no long word to break table layout.\n>\n> A fixed value which is greater than table width for `scroll.x` is recommended. The sum of unfixed columns should not greater than `scroll.x`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-fixed-gapped-columns" title="Stack Fixed Columns" of={StackFixedColumns} code={Demo21Source}>
        <DocMarkdown>{vi ? "Cột chỉ được cố định khi cuộn qua một khoảng nhất định, và cuộn tiếp để xếp chồng các cột khác. Nên dùng cùng `bordered`." : "Fixed column only when scroll some distance, and scroll to stack other columns. Recommend use with `bordered`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-fixed-columns-header" title="Fixed Columns and Header" of={FixedColumnsAndHeader} code={Demo22Source}>
        <DocMarkdown>{vi ? "Giải pháp hiển thị lượng lớn dữ liệu với các cột dài.\n\n> Hãy chỉ định độ rộng của các cột nếu header và ô không thẳng hàng. Nếu độ rộng đã chỉ định không có tác dụng hoặc có khoảng hở giữa các cột, hãy thử để ít nhất một cột không có độ rộng để khớp với bố cục linh hoạt, hoặc đảm bảo không có từ quá dài làm vỡ bố cục bảng.\n>\n> Nên dùng giá trị cố định lớn hơn độ rộng của bảng cho `scroll.x`. Tổng độ rộng của các cột không cố định không nên lớn hơn `scroll.x`." : "A Solution for displaying large amounts of data with long columns.\n\n> Specify the width of columns if header and cell do not align properly. If specified width is not working or have gutter between columns, please try to leave one column at least without width to fit fluid layout, or make sure no long word to break table layout.\n>\n> A fixed value which is greater than table width for `scroll.x` is recommended. The sum of unfixed columns should not greater than `scroll.x`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-hidden-columns" title="Hidden Columns" of={HiddenColumns} code={Demo23Source}>
        <DocMarkdown>{vi ? "Ẩn cột bằng `hidden`." : "Hide columns with `hidden`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-grouping-columns" title="Grouping table head" of={GroupingTableHead} code={Demo24Source}>
        <DocMarkdown>{vi ? "Nhóm header của bảng bằng `columns[n].children`." : "Group table head with `columns[n].children`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-edit-cell" title="Editable Cells" of={EditableCells} code={Demo25Source}>
        <DocMarkdown>{vi ? "Bảng có ô chỉnh sửa được. Khi dùng cùng `shouldCellUpdate`, hãy chú ý đến closure." : "Table with editable cells. When work with `shouldCellUpdate`, please take care of closure."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-edit-row" title="Editable Rows" of={EditableRows} code={Demo26Source}>
        <DocMarkdown>{vi ? "Bảng có hàng chỉnh sửa được." : "Table with editable rows."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-nested-table" title="Nested tables" of={NestedTables} code={Demo27Source}>
        <DocMarkdown>{vi ? "Hiển thị thông tin chi tiết hơn của từng hàng." : "Showing more detailed info of every row."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-drag-sorting" title="Drag sorting" of={DragSorting} code={Demo28Source}>
        <DocMarkdown>{vi ? "Bằng cách dùng `components`, chúng ta có thể tích hợp bảng với [dnd-kit](https://github.com/clauderic/dnd-kit) để triển khai chức năng kéo thả sắp xếp." : "By using `components`, we can integrate table with [dnd-kit](https://github.com/clauderic/dnd-kit) to implement drag sorting function."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/modifiers</code>, <code>@dnd-kit/sortable</code>, <code>@dnd-kit/utilities</code></p>
      </DemoBox>
      <DemoBox id="table-demo-drag-column-sorting" title="Drag Column sorting" of={DragColumnSorting} code={Demo29Source}>
        <DocMarkdown>{vi ? "Bằng cách dùng `components`, chúng ta có thể tích hợp bảng với [dnd-kit](https://github.com/clauderic/dnd-kit) để triển khai chức năng kéo thả sắp xếp cột." : "By using `components`, we can integrate table with [dnd-kit](https://github.com/clauderic/dnd-kit) to implement column drag sorting function."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/modifiers</code>, <code>@dnd-kit/sortable</code></p>
      </DemoBox>
      <DemoBox id="table-demo-drag-sorting-handler" title="Drag sorting with handler" of={DragSortingWithHandler} code={Demo30Source}>
        <DocMarkdown>{vi ? "Ngoài ra, bạn có thể triển khai kéo thả sắp xếp bằng tay cầm (handler) với [dnd-kit](https://github.com/clauderic/dnd-kit)." : "Alternatively you can implement drag sorting with handler using [dnd-kit](https://github.com/clauderic/dnd-kit)."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/modifiers</code>, <code>@dnd-kit/sortable</code>, <code>@dnd-kit/utilities</code></p>
      </DemoBox>
      <DemoBox id="table-demo-ellipsis" title="ellipsis column" of={EllipsisColumn} code={Demo31Source}>
        <DocMarkdown>{vi ? "Cắt bớt nội dung ô bằng dấu ba chấm bằng cách đặt `column.ellipsis`.\n\n> Hiện chưa thể cắt bớt header của bảng có sorter và bộ lọc." : "Ellipsis cell content via setting `column.ellipsis`.\n\n> Cannot ellipsis table header with sorters and filters for now."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-column-defaults" title="Shared column props" of={SharedColumnProps} code={Demo32Source}>
        <DocMarkdown>{vi ? "Dùng `column` để đặt các props cột dùng chung cho bảng và ghi đè theo từng cột khi cần." : "Use `column` to set shared column props on the table and override them per column when needed."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-ellipsis-custom-tooltip" title="ellipsis column custom tooltip" of={EllipsisColumnCustomTooltip} code={Demo33Source}>
        <DocMarkdown>{vi ? "Cắt bớt nội dung ô bằng dấu ba chấm bằng cách đặt `column.ellipsis.showTitle`, dùng `Tooltip` thay cho thuộc tính title của html." : "Ellipsis cell content via setting `column.ellipsis.showTitle`, use `Tooltip` instead of the html title attribute."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-custom-empty" title="Custom empty" of={CustomEmpty} code={Demo34Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh trạng thái rỗng." : "Custom empty status."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-summary" title="Summary" of={Summary} code={Demo35Source}>
        <DocMarkdown>{vi ? "Đặt nội dung tổng kết bằng prop `summary`. Đồng bộ trạng thái cố định của cột với `Table.Summary.Cell`. Bạn có thể cố định bằng cách đặt prop `fixed` của `Table.Summary`." : "Set summary content by `summary` prop. Sync column fixed status with `Table.Summary.Cell`. You can fixed it by set `Table.Summary` `fixed` prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-virtual-list" title="Virtual list" of={VirtualList} code={Demo36Source}>
        <DocMarkdown>{vi ? "Đặt `virtual` để bật cuộn ảo, đồng thời phải đặt `scroll.x` và `scroll.y` cùng lúc với kiểu `number`." : "Set `virtual` to enable virtual scroll, and `scroll.x` and `scroll.y` must be set at the same time with `number` type."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-responsive" title="Responsive" of={Responsive} code={Demo37Source}>
        <DocMarkdown>{vi ? "Cột responsive." : "Responsive columns."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-pagination" title="Pagination Settings" of={PaginationSettings} code={Demo38Source}>
        <DocMarkdown>{vi ? "Cài đặt phân trang của bảng." : "Table pagination settings."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-sticky" title="Fixed header and scroll bar with the page" of={FixedHeaderAndScrollBarWithThePage} code={Demo39Source}>
        <DocMarkdown>{vi ? "Với bảng dài, cần cuộn để xem header và thanh cuộn, khi đó bạn có thể đặt header và thanh cuộn cố định để chúng đi theo trang." : "For long table, need to scroll to view the header and scroll bar, then you can now set the fixed header and scroll bar to follow the page."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-dynamic-settings" title="Dynamic Settings" of={DynamicSettings} code={Demo40Source}>
        <DocMarkdown>{vi ? "Chọn các cài đặt khác nhau để xem kết quả." : "Select different settings to see the result."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="table-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo41Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Table bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Table by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Table\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| bordered | Có hiển thị viền cho toàn bộ bảng hay không | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| column | Các props dùng chung áp dụng cho các cột khi cột đó không tự định nghĩa cùng thuộc tính | Partial&lt;[ColumnType](#column)> | - | × |\n| columns | Các cột của bảng | [ColumnsType](#column)\\[] | - | × |\n| components | Ghi đè các phần tử mặc định của bảng | TableComponents | - | × |\n| dataSource | Mảng các bản ghi dữ liệu cần hiển thị | object\\[] | - | × |\n| expandable | Cấu hình nội dung mở rộng | [expandable](#expandable) | - | ✓ |\n| footer | Hàm render footer của bảng | function(currentPageData) | - | × |\n| getPopupContainer | Container render của các dropdown trong bảng | (triggerNode) => HTMLElement | () => TableHtmlElement | × |\n| loading | Trạng thái đang tải của bảng | boolean \\| Spin Props | false | × |\n| locale | Các văn bản i18n gồm lọc, sắp xếp, văn bản rỗng, v.v. | object | Default Value | × |\n| pagination | Cấu hình phân trang. Bạn có thể tham khảo [cấu hình](#pagination) phân trang của bảng hoặc tài liệu `pagination` đầy đủ, đặt là `false` để ẩn | object \\| `false` | - | × |\n| rowClassName | className của hàng | function(record, index): string | - | × |\n| rowKey | Key duy nhất của hàng, có thể là string hoặc hàm trả về string | string \\| function(record): string | `key` | ✓ |\n| rowSelection | [Cấu hình](#rowselection) chọn hàng | object | - | × |\n| rowHoverable | Hiệu ứng hover của hàng | boolean | true | × |\n| scroll | Bảng có cuộn được hay không, [cấu hình](#scroll) | object | - | ✓ |\n| showHeader | Có hiển thị header của bảng hay không | boolean | true | × |\n| showSorterTooltip | Header hiển thị tooltip hướng sắp xếp tiếp theo. Nếu kiểu là object, nó sẽ được đặt làm thuộc tính của Tooltip | boolean \\| Tooltip props & `{target?: 'full-header' \\| 'sorter-icon' }` | { target: 'full-header' } | × |\n| size | Kích thước của bảng | `large` \\| `medium` \\| `small` | `large` | × |\n| sortDirections | Các cách sắp xếp được hỗ trợ, có thể là `ascend`, `descend` | Array | \\[`ascend`, `descend`] | × |\n| sticky | Đặt header và thanh cuộn dính (sticky) | boolean \\| `{offsetHeader?: number, offsetScroll?: number, getContainer?: () => HTMLElement}` | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| summary | Nội dung tổng kết | (currentData) => ReactNode | - | × |\n| tableLayout | Thuộc tính [table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout) của phần tử table | - \\| `auto` \\| `fixed` | -<hr />`fixed` khi cố định header / cột, hoặc khi dùng `column.ellipsis` | × |\n| title | Hàm render tiêu đề của bảng | function(currentPageData) | - | × |\n| virtual | Hỗ trợ danh sách ảo | boolean | - | × |\n| onChange | Hàm callback được gọi khi phân trang, bộ lọc hoặc sorter thay đổi | function(pagination, filters, sorter, extra: { currentDataSource: \\[], action: `paginate` \\| `sort` \\| `filter` }) | - | × |\n| onHeaderRow | Đặt props cho từng hàng header | function(columns, index) | - | × |\n| onRow | Đặt props cho từng hàng | function(record, index) | - | × |\n| onScroll | Được kích hoạt khi cuộn phần body của bảng. Lưu ý khi dùng `virtual`, chỉ cuộn dọc mới kích hoạt sự kiện | function(event) | - | × |\n\n### Ref của Table\n\n| Thuộc tính | Mô tả | Kiểu |\n| --- | --- | --- |\n| nativeElement | Phần tử bao ngoài | HTMLDivElement |\n| scrollTo | Kích hoạt cuộn tới vị trí đích. `key` khớp với `rowKey` của bản ghi. Khi chỉ định `offset`, bảng sẽ cuộn để căn hàng đích lên trên cùng với độ lệch đã cho và không dùng cùng `top`. Tham số `align` tuỳ chọn để điều khiển căn chỉnh: `start` căn lên trên, `center` căn giữa, `end` căn xuống dưới, `nearest` căn thông minh (mặc định). Căn `center` không được hỗ trợ ở chế độ cuộn ảo | (config: { index?: number, key?: React.Key, top?: number, offset?: number, align?: 'start' \\| 'center' \\| 'end' \\| 'nearest' }) => void |\n\n#### Cách dùng onRow\n\nGiống với `onRow` `onHeaderRow` `onCell` `onHeaderCell`\n\n" : "## API\n\n### Table\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| bordered | Whether to show all table borders | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| column | Shared props applied to columns when the same property is not defined on the column itself | Partial&lt;[ColumnType](#column)> | - | × |\n| columns | Columns of table | [ColumnsType](#column)\\[] | - | × |\n| components | Override default table elements | TableComponents | - | × |\n| dataSource | Data record array to be displayed | object\\[] | - | × |\n| expandable | Config expandable content | [expandable](#expandable) | - | ✓ |\n| footer | Table footer renderer | function(currentPageData) | - | × |\n| getPopupContainer | The render container of dropdowns in table | (triggerNode) => HTMLElement | () => TableHtmlElement | × |\n| loading | Loading status of table | boolean \\| Spin Props | false | × |\n| locale | The i18n text including filter, sort, empty text, etc | object | Default Value | × |\n| pagination | Config of pagination. You can ref table pagination [config](#pagination) or full `pagination` document, hide it by setting it to `false` | object \\| `false` | - | × |\n| rowClassName | Row's className | function(record, index): string | - | × |\n| rowKey | Row's unique key, could be a string or function that returns a string | string \\| function(record): string | `key` | ✓ |\n| rowSelection | Row selection [config](#rowselection) | object | - | × |\n| rowHoverable | Row hover | boolean | true | × |\n| scroll | Whether the table can be scrollable, [config](#scroll) | object | - | ✓ |\n| showHeader | Whether to show table header | boolean | true | × |\n| showSorterTooltip | The header show next sorter direction tooltip. It will be set as the property of Tooltip if its type is object | boolean \\| Tooltip props & `{target?: 'full-header' \\| 'sorter-icon' }` | { target: 'full-header' } | × |\n| size | Size of table | `large` \\| `medium` \\| `small` | `large` | × |\n| sortDirections | Supported sort way, could be `ascend`, `descend` | Array | \\[`ascend`, `descend`] | × |\n| sticky | Set sticky header and scroll bar | boolean \\| `{offsetHeader?: number, offsetScroll?: number, getContainer?: () => HTMLElement}` | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| summary | Summary content | (currentData) => ReactNode | - | × |\n| tableLayout | The [table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout) attribute of table element | - \\| `auto` \\| `fixed` | -<hr />`fixed` when header/columns are fixed, or using `column.ellipsis` | × |\n| title | Table title renderer | function(currentPageData) | - | × |\n| virtual | Support virtual list | boolean | - | × |\n| onChange | Callback executed when pagination, filters or sorter is changed | function(pagination, filters, sorter, extra: { currentDataSource: \\[], action: `paginate` \\| `sort` \\| `filter` }) | - | × |\n| onHeaderRow | Set props on per header row | function(columns, index) | - | × |\n| onRow | Set props on per row | function(record, index) | - | × |\n| onScroll | Triggered when the table body is scrolled. Note that only vertical scrolling will trigger the event when `virtual` | function(event) | - | × |\n\n### Table ref\n\n| Property | Description | Type |\n| --- | --- | --- |\n| nativeElement | The wrap element | HTMLDivElement |\n| scrollTo | Trigger to scroll to target position. `key` match with record `rowKey`. When `offset` is specified, the table will scroll to align the target row to the top with the given offset and not working with `top`. Optional `align` param to control alignment: `start` align to top, `center` align to center, `end` align to bottom, `nearest` smart align (default). `center` align is not supported in virtual scrolling mode | (config: { index?: number, key?: React.Key, top?: number, offset?: number, align?: 'start' \\| 'center' \\| 'end' \\| 'nearest' }) => void |\n\n#### onRow usage\n\nSame as `onRow` `onHeaderRow` `onCell` `onHeaderCell`\n\n", "```jsx\n<Table\n  onRow={(record, rowIndex) => {\n    return {\n      onClick: (event) => {}, // click row\n      onDoubleClick: (event) => {}, // double click row\n      onContextMenu: (event) => {}, // right button click row\n      onMouseEnter: (event) => {}, // mouse enter row\n      onMouseLeave: (event) => {}, // mouse leave row\n    };\n  }}\n  onHeaderRow={(columns, index) => {\n    return {\n      onClick: () => {}, // click header row\n    };\n  }}\n/>\n```", vi ? "\n\n### Column\n\nMột trong các prop `columns` của Table để mô tả các cột của bảng, Column có cùng API.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| align | Chỉ định hướng căn lề của cột | `left` \\| `right` \\| `center` | `left` |\n| className | className của cột này | string | - |\n| colSpan | Span của tiêu đề cột này | number | - |\n| dataIndex | Trường hiển thị của bản ghi dữ liệu, hỗ trợ đường dẫn lồng nhau bằng mảng string | string \\| string\\[] | - |\n| defaultFilteredValue | Các giá trị lọc mặc định | string\\[] | - |\n| filterResetToDefaultFilteredValue | Khi nhấn nút đặt lại, có khôi phục bộ lọc mặc định hay không | boolean | false |\n| defaultSortOrder | Thứ tự sắp xếp mặc định của các giá trị | `ascend` \\| `descend` | - |\n| ellipsis | Cắt bớt nội dung ô bằng dấu ba chấm, hiện chưa dùng được với sorter và bộ lọc.<br />tableLayout sẽ là `fixed` khi `ellipsis` là `true` hoặc `{ showTitle?: boolean }` | boolean \\| {showTitle?: boolean } | false |\n| filterDropdown | Lớp phủ lọc tuỳ chỉnh | ReactNode \\| (props: FilterDropdownProps) => ReactNode | - |\n| filtered | `dataSource` có được lọc hay không | boolean | false |\n| filteredValue | Giá trị lọc được điều khiển (controlled), icon lọc sẽ được làm nổi bật | string\\[] | - |\n| filterIcon | Icon lọc tuỳ chỉnh | ReactNode \\| (filtered: boolean) => ReactNode | - |\n| filterOnClose | Có kích hoạt lọc khi menu lọc đóng hay không | boolean | true |\n| filterMultiple | Có cho chọn nhiều bộ lọc hay không | boolean | true |\n| filterMode | Chỉ định giao diện lọc | 'menu' \\| 'tree' | 'menu' |\n| filterSearch | Menu lọc có tìm kiếm được hay không | boolean \\| function(input, record):boolean | false |\n| filters | Cấu hình menu lọc | object\\[] | - |\n| filterDropdownProps | Props dropdown tuỳ chỉnh | DropdownProps | - |\n| fixed | (IE không hỗ trợ) Đặt cột cố định: `true` (giống `'start'`) `'start'` `'end'` | boolean \\| string | false |\n| key | Key duy nhất của cột này, bạn có thể bỏ qua prop này nếu đã đặt `dataIndex` duy nhất | string | - |\n| render | Hàm render của ô bảng. `value` là giá trị của ô hiện tại; `record` là object giá trị của hàng hiện tại; `index` là số thứ tự hàng. Giá trị trả về phải là ReactNode | (value: V, record: T, index: number): ReactNode | - |\n| responsive | Danh sách các breakpoint mà cột này được hiển thị. Luôn hiển thị nếu không đặt | Breakpoint\\[] | - |\n| rowScope | Đặt thuộc tính scope cho tất cả các ô trong cột này | `row` \\| `rowgroup` | - |\n| shouldCellUpdate | Điều khiển logic render của ô | (record, prevRecord) => boolean | - |\n| showSorterTooltip | Header có hiển thị tooltip hướng sắp xếp tiếp theo hay không, ghi đè `showSorterTooltip` trong table | boolean \\| Tooltip props & `{target?: 'full-header' \\| 'sorter-icon' }` | { target: 'full-header' } |\n| sortDirections | Các cách sắp xếp được hỗ trợ, ghi đè `sortDirections` trong `Table`, có thể là `ascend`, `descend` | Array | \\[`ascend`, `descend`] |\n| sorter | Hàm sắp xếp cho sắp xếp local, xem compareFunction của [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort). Nếu sắp xếp ở phía server, đặt là `true`, còn nếu muốn hỗ trợ sắp xếp nhiều cột, có thể đặt là `{ multiple: number }` | function \\| boolean \\| { compare: function, multiple: number } | - |\n| sortOrder | Thứ tự sắp xếp của các giá trị: `ascend` `descend` `null` | `ascend` \\| `descend` \\| null | - |\n| sortIcon | Icon sắp xếp tuỳ chỉnh | (props: { sortOrder }) => ReactNode | - |\n| title | Tiêu đề của cột này | ReactNode \\| ({ sortColumns, filters }) => ReactNode | - |\n| width | Độ rộng của cột này | string \\| number | - |\n| minWidth | Độ rộng tối thiểu của cột này, chỉ có tác dụng khi `tableLayout=\"auto\"` | number | - |\n| hidden | Ẩn cột này | boolean | false |\n| onCell | Đặt props cho từng ô | function(record, rowIndex) | - |\n| onFilter | Hàm xác định hàng có được hiển thị khi lọc hay không | function(value, record) => boolean | - |\n| onHeaderCell | Đặt props cho từng ô header | function(column) | - |\n\n### ColumnGroup\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| -------- | ------------------------- | --------- | ------- |\n| title | Tiêu đề của nhóm cột | ReactNode | - |\n\n### pagination\n\nCác thuộc tính của phân trang.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| placement | Chỉ định vị trí của `Pagination`, có thể là`topStart` \\| `topCenter` \\| `topEnd` \\|`bottomStart` \\| `bottomCenter` \\| `bottomEnd` \\| `none` | Array | \\[`bottomEnd`] |\n\nXem thêm về phân trang, vui lòng xem `Pagination`.\n\n### expandable\n\nCác thuộc tính của expandable.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| childrenColumnName | Cột chứa children để hiển thị | string | children |\n| columnTitle | Đặt tiêu đề của cột mở rộng | ReactNode | - |\n| columnWidth | Đặt độ rộng của cột mở rộng | string \\| number | - |\n| defaultExpandAllRows | Mở rộng tất cả các hàng ban đầu | boolean | false |\n| defaultExpandedRowKeys | Các key hàng được mở rộng ban đầu | string\\[] | - |\n| expandedRowClassName | className của hàng mở rộng | string \\| (record, index, indent) => string | - |\n| expandedRowKeys | Các key hàng đang được mở rộng | string\\[] | - |\n| expandedRowRender | Hàm render container mở rộng cho từng hàng | function(record, index, indent, expanded): ReactNode | - |\n| expandIcon | Tuỳ chỉnh icon mở rộng hàng. | function(props): ReactNode | - |\n| expandRowByClick | Có mở rộng hàng khi nhấn vào bất kỳ đâu trong cả hàng hay không | boolean | false |\n| fixed | Icon mở rộng có được cố định hay không. Tuỳ chọn true `left` `right` | boolean \\| string | false |\n| forceRender | Buộc render nội dung hàng mở rộng trước khi mở rộng. Ở chế độ ảo, chỉ các hàng đang được danh sách ảo mount mới bị buộc render; các hàng ngoài màn hình vẫn có thể bị unmount | boolean | false |\n| indentSize | Kích thước thụt lề tính bằng pixel của dữ liệu dạng cây | number | 15 |\n| rowExpandable | Cho phép hàng có thể mở rộng | (record) => boolean | - |\n| showExpandColumn | Hiển thị cột mở rộng | boolean | true |\n| onExpand | Hàm callback được gọi khi nhấn vào icon mở rộng của hàng | function(expanded, record) | - |\n| onExpandedRowsChange | Hàm callback được gọi khi các hàng mở rộng thay đổi | function(expandedRows) | - |\n\n### rowSelection\n\nCác thuộc tính của chọn hàng.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| align | Đặt căn lề của cột chọn | `left` \\| `right` \\| `center` | `left` |\n| checkStrictly | Kiểm tra hàng bảng chính xác; hàng cha và hàng con không liên kết với nhau | boolean | true |\n| columnTitle | Đặt tiêu đề của cột chọn | ReactNode \\| (originalNode: ReactNode) => ReactNode | - |\n| columnWidth | Đặt độ rộng của cột chọn | string \\| number | `32px` |\n| fixed | Cố định cột chọn ở bên trái | boolean | - |\n| getCheckboxProps | Lấy props của Checkbox hoặc Radio | function(record) | - |\n| getTitleCheckboxProps | Lấy props của Checkbox ở tiêu đề | function() | - |\n| hideSelectAll | Ẩn checkbox chọn tất cả và lựa chọn tuỳ chỉnh | boolean | false |\n| preserveSelectedRowKeys | Giữ `key` đã chọn kể cả khi nó bị xoá khỏi `dataSource` | boolean | - |\n| renderCell | Hàm render của ô bảng. Giống `render` trong column | (checked: boolean, record: T, index: number, originNode: ReactNode): ReactNode | - |\n| selectedRowKeys | Các key hàng được chọn (controlled) | string\\[] \\| number\\[] | \\[] |\n| defaultSelectedRowKeys | Các key hàng được chọn mặc định | string\\[] \\| number\\[] | \\[] |\n| selections | [Cấu hình](#selection) lựa chọn tuỳ chỉnh, chỉ hiển thị các lựa chọn mặc định khi đặt là `true` | object\\[] \\| boolean | - |\n| type | `checkbox` hoặc `radio` | `checkbox` \\| `radio` | `checkbox` |\n| onCell | Đặt props cho từng ô. Giống `onCell` trong column | function(record, rowIndex) | - |\n| onChange | Hàm callback được gọi khi các hàng được chọn thay đổi | function(selectedRowKeys, selectedRows, info: { type }) | - |\n| onSelect | Hàm callback được gọi khi chọn/bỏ chọn một hàng | function(record, selected, selectedRows, nativeEvent) | - |\n\n### scroll\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| scrollToFirstRowOnChange | Có cuộn lên đầu bảng khi thay đổi phân trang, sắp xếp, lọc hay không | boolean | - |\n| x | Đặt cuộn ngang, cũng có thể dùng để chỉ định độ rộng của vùng cuộn, có thể là number, giá trị phần trăm, true và ['max-content'](https://developer.mozilla.org/en-US/docs/Web/CSS/width#max-content) | string \\| number \\| true | - |\n| y | Đặt cuộn dọc, cũng có thể dùng để chỉ định chiều cao của vùng cuộn, có thể là string hoặc number | string \\| number | - |\n\n### selection\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| key | Key duy nhất của lựa chọn này | string | - |\n| text | Văn bản hiển thị của lựa chọn này | ReactNode | - |\n| onSelect | Hàm callback được gọi khi nhấn vào lựa chọn này | function(changeableRowKeys) | - |\n\n## Dùng trong TypeScript\n\n" : "\n\n### Column\n\nOne of the Table `columns` prop for describing the table's columns, Column has the same API.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| align | The specify which way that column is aligned | `left` \\| `right` \\| `center` | `left` |\n| className | The className of this column | string | - |\n| colSpan | Span of this column's title | number | - |\n| dataIndex | Display field of the data record, support nest path by string array | string \\| string\\[] | - |\n| defaultFilteredValue | Default filtered values | string\\[] | - |\n| filterResetToDefaultFilteredValue | click the reset button, whether to restore the default filter | boolean | false |\n| defaultSortOrder | Default order of sorted values | `ascend` \\| `descend` | - |\n| ellipsis | The ellipsis cell content, not working with sorter and filters for now.<br />tableLayout would be `fixed` when `ellipsis` is `true` or `{ showTitle?: boolean }` | boolean \\| {showTitle?: boolean } | false |\n| filterDropdown | Customized filter overlay | ReactNode \\| (props: FilterDropdownProps) => ReactNode | - |\n| filtered | Whether the `dataSource` is filtered | boolean | false |\n| filteredValue | Controlled filtered value, filter icon will highlight | string\\[] | - |\n| filterIcon | Customized filter icon | ReactNode \\| (filtered: boolean) => ReactNode | - |\n| filterOnClose | Whether to trigger filter when the filter menu closes | boolean | true |\n| filterMultiple | Whether multiple filters can be selected | boolean | true |\n| filterMode | To specify the filter interface | 'menu' \\| 'tree' | 'menu' |\n| filterSearch | Whether to be searchable for filter menu | boolean \\| function(input, record):boolean | false |\n| filters | Filter menu config | object\\[] | - |\n| filterDropdownProps | Customized dropdown props | DropdownProps | - |\n| fixed | (IE not support) Set column to be fixed: `true`(same as `'start'`) `'start'` `'end'` | boolean \\| string | false |\n| key | Unique key of this column, you can ignore this prop if you've set a unique `dataIndex` | string | - |\n| render | Renderer of the table cell. `value` is the value of current cell; `record` is the value object of current row; `index` is the row number. The return value should be a ReactNode | (value: V, record: T, index: number): ReactNode | - |\n| responsive | The list of breakpoints at which to display this column. Always visible if not set | Breakpoint\\[] | - |\n| rowScope | Set scope attribute for all cells in this column | `row` \\| `rowgroup` | - |\n| shouldCellUpdate | Control cell render logic | (record, prevRecord) => boolean | - |\n| showSorterTooltip | If header show next sorter direction tooltip, override `showSorterTooltip` in table | boolean \\| Tooltip props & `{target?: 'full-header' \\| 'sorter-icon' }` | { target: 'full-header' } |\n| sortDirections | Supported sort way, override `sortDirections` in `Table`, could be `ascend`, `descend` | Array | \\[`ascend`, `descend`] |\n| sorter | Sort function for local sort, see [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)'s compareFunction. If it is server-side sorting, set to `true`, but if you want to support multi-column sorting, you can set it to `{ multiple: number }` | function \\| boolean \\| { compare: function, multiple: number } | - |\n| sortOrder | Order of sorted values: `ascend` `descend` `null` | `ascend` \\| `descend` \\| null | - |\n| sortIcon | Customized sort icon | (props: { sortOrder }) => ReactNode | - |\n| title | Title of this column | ReactNode \\| ({ sortColumns, filters }) => ReactNode | - |\n| width | Width of this column | string \\| number | - |\n| minWidth | Min width of this column, only works when `tableLayout=\"auto\"` | number | - |\n| hidden | Hidden this column | boolean | false |\n| onCell | Set props on per cell | function(record, rowIndex) | - |\n| onFilter | Function that determines if the row is displayed when filtered | function(value, record) => boolean | - |\n| onHeaderCell | Set props on per header cell | function(column) | - |\n\n### ColumnGroup\n\n| Property | Description | Type | Default |\n| -------- | ------------------------- | --------- | ------- |\n| title | Title of the column group | ReactNode | - |\n\n### pagination\n\nProperties for pagination.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| placement | Specify the placement of `Pagination`, could be`topStart` \\| `topCenter` \\| `topEnd` \\|`bottomStart` \\| `bottomCenter` \\| `bottomEnd` \\| `none` | Array | \\[`bottomEnd`] |\n\nMore about pagination, please check `Pagination`.\n\n### expandable\n\nProperties for expandable.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| childrenColumnName | The column contains children to display | string | children |\n| columnTitle | Set the title of the expand column | ReactNode | - |\n| columnWidth | Set the width of the expand column | string \\| number | - |\n| defaultExpandAllRows | Expand all rows initially | boolean | false |\n| defaultExpandedRowKeys | Initial expanded row keys | string\\[] | - |\n| expandedRowClassName | Expanded row's className | string \\| (record, index, indent) => string | - |\n| expandedRowKeys | Current expanded row keys | string\\[] | - |\n| expandedRowRender | Expanded container render for each row | function(record, index, indent, expanded): ReactNode | - |\n| expandIcon | Customize row expand Icon. | function(props): ReactNode | - |\n| expandRowByClick | Whether to expand row by clicking anywhere in the whole row | boolean | false |\n| fixed | Whether the expansion icon is fixed. Optional true `left` `right` | boolean \\| string | false |\n| forceRender | Force render expanded row content before expansion. In virtual mode, only rows currently mounted by the virtual list are force-rendered; off-screen rows may still be unmounted | boolean | false |\n| indentSize | Indent size in pixels of tree data | number | 15 |\n| rowExpandable | Enable row can be expandable | (record) => boolean | - |\n| showExpandColumn | Show expand column | boolean | true |\n| onExpand | Callback executed when the row expand icon is clicked | function(expanded, record) | - |\n| onExpandedRowsChange | Callback executed when the expanded rows change | function(expandedRows) | - |\n\n### rowSelection\n\nProperties for row selection.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| align | Set the alignment of selection column | `left` \\| `right` \\| `center` | `left` |\n| checkStrictly | Check table row precisely; parent row and children rows are not associated | boolean | true |\n| columnTitle | Set the title of the selection column | ReactNode \\| (originalNode: ReactNode) => ReactNode | - |\n| columnWidth | Set the width of the selection column | string \\| number | `32px` |\n| fixed | Fixed selection column on the left | boolean | - |\n| getCheckboxProps | Get Checkbox or Radio props | function(record) | - |\n| getTitleCheckboxProps | Get title Checkbox props | function() | - |\n| hideSelectAll | Hide the selectAll checkbox and custom selection | boolean | false |\n| preserveSelectedRowKeys | Keep selection `key` even when it removed from `dataSource` | boolean | - |\n| renderCell | Renderer of the table cell. Same as `render` in column | (checked: boolean, record: T, index: number, originNode: ReactNode): ReactNode | - |\n| selectedRowKeys | Controlled selected row keys | string\\[] \\| number\\[] | \\[] |\n| defaultSelectedRowKeys | Default selected row keys | string\\[] \\| number\\[] | \\[] |\n| selections | Custom selection [config](#selection), only displays default selections when set to `true` | object\\[] \\| boolean | - |\n| type | `checkbox` or `radio` | `checkbox` \\| `radio` | `checkbox` |\n| onCell | Set props on per cell. Same as `onCell` in column | function(record, rowIndex) | - |\n| onChange | Callback executed when selected rows change | function(selectedRowKeys, selectedRows, info: { type }) | - |\n| onSelect | Callback executed when select/deselect one row | function(record, selected, selectedRows, nativeEvent) | - |\n\n### scroll\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| scrollToFirstRowOnChange | Whether to scroll to the top of the table when paging, sorting, filtering changes | boolean | - |\n| x | Set horizontal scrolling, can also be used to specify the width of the scroll area, could be number, percent value, true and ['max-content'](https://developer.mozilla.org/en-US/docs/Web/CSS/width#max-content) | string \\| number \\| true | - |\n| y | Set vertical scrolling, can also be used to specify the height of the scroll area, could be string or number | string \\| number | - |\n\n### selection\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| key | Unique key of this selection | string | - |\n| text | Display text of this selection | ReactNode | - |\n| onSelect | Callback executed when this selection is clicked | function(changeableRowKeys) | - |\n\n## Using in TypeScript\n\n", "```tsx\nimport React from 'react';\nimport { Table } from '@fabi/ui';\nimport type { TableColumnsType } from '@fabi/ui';\n\ninterface User {\n  key: number;\n  name: string;\n}\n\nconst columns: TableColumnsType<User> = [\n  {\n    key: 'name',\n    title: 'Name',\n    dataIndex: 'name',\n  },\n];\n\nconst data: User[] = [\n  {\n    key: 0,\n    name: 'Jack',\n  },\n];\n\nconst Demo: React.FC = () => (\n  <>\n    <Table<User> columns={columns} dataSource={data} />\n    {/* JSX style usage */}\n    <Table<User> dataSource={data}>\n      <Table.Column<User> key=\"name\" title=\"Name\" dataIndex=\"name\" />\n    </Table>\n  </>\n);\n\nexport default Demo;\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo42 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Table" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Lưu ý\n\nTheo [tài liệu React](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key), mỗi phần tử con trong một mảng nên được gán một key duy nhất. Các giá trị bên trong `dataSource` và `columns` của Table nên tuân theo quy tắc này. Theo mặc định, `dataSource[i].key` sẽ được xem là giá trị key của `dataSource`.\n\nNếu `dataSource[i].key` không được cung cấp, bạn nên chỉ định khoá chính của giá trị dataSource qua `rowKey`, như bên dưới. Nếu không, các cảnh báo như ở trên sẽ hiện trong console của trình duyệt.\n\n" : "## Note\n\nAccording to the [React documentation](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key), every child in an array should be assigned a unique key. The values inside the Table's `dataSource` and `columns` should follow this rule. By default, `dataSource[i].key` will be treated as the key value for `dataSource`.\n\nIf `dataSource[i].key` is not provided, then you should specify the primary key of dataSource value via `rowKey`, as shown below. If not, warnings like the one above will show in browser console.\n\n", "```jsx\n// primary key is uid\nreturn <Table rowKey=\"uid\" />;\n// or\nreturn <Table rowKey={(record) => record.uid} />;\n```", vi ? "\n\n## Câu hỏi thường gặp\n\n### Làm sao ẩn phân trang khi chỉ có một trang hoặc không có dữ liệu?\n\nBạn có thể đặt `hideOnSinglePage` trong prop `pagination`.\n\n### Table quay về trang đầu khi lọc dữ liệu.\n\nTổng số trang của bảng thường giảm sau khi lọc dữ liệu, theo mặc định chúng tôi quay về trang đầu trong trường hợp trang hiện tại nằm ngoài kết quả đã lọc.\n\nBạn có thể cần giữ nguyên trang hiện tại sau khi lọc khi lấy dữ liệu từ dịch vụ từ xa.\n\nBạn cũng có thể dùng action trong tham số extra để xác định khi nào quay về trang đầu.\n\n### Tại sao phân trang của Table hiển thị bộ đổi kích thước trang?\n\nĐể cải thiện trải nghiệm người dùng, Pagination hiển thị bộ đổi kích thước trang theo mặc định khi `total > 50`. Bạn có thể đặt `showSizeChanger=false` để tắt tính năng này.\n\n### Tại sao Table render lại toàn bộ khi state thay đổi?\n\nTable không thể biết state nào được dùng trong `columns.render`, nên nó luôn cần render lại toàn bộ để tránh lỗi đồng bộ. Bạn có thể dùng `column.shouldCellUpdate` để điều khiển việc render.\n\n### Tôi nên xử lý sự cố hiệu năng của Table như thế nào?\n\nReact DevTools có thể thêm chi phí phụ khi profiling các bảng phức tạp, đặc biệt là bảng có nhiều hàng hoặc ô. Nếu bạn nhận thấy giật lag rõ rệt, hãy thử tắt React DevTools hoặc thử trong môi trường trình duyệt sạch trước. Nếu vấn đề hiệu năng vẫn tái hiện được trong môi trường chạy bình thường, hãy cung cấp một bản tái hiện tối thiểu để chúng tôi tiếp tục điều tra.\n\n### Xử lý thế nào khi cột cố định hiển thị đè lên lớp mask?\n\nCột cố định dùng `z-index` để nằm trên các cột khác. Đôi khi bạn sẽ thấy cột cố định cũng nằm đè lên lớp mask của bạn. Bạn có thể đặt `z-index` cho lớp mask để giải quyết.\n\n### Làm sao tuỳ chỉnh render Checkbox của Table (ví dụ thêm Tooltip)?\n\nBạn có thể dùng `rowSelection.renderCell` để tuỳ chỉnh render Checkbox của Table.\n\n### Tại sao components.body.wrapper hoặc components.body.row báo lỗi khi bật virtual?\n\nVì bảng ảo cần lấy ref của nó để tính toán, nên bạn cần dùng wrapper `React.forwardRef` và truyền ref vào dom. Như sau:\n\n" : "\n\n## FAQ\n\n### How to hide pagination when single page or no data?\n\nYou can set `hideOnSinglePage` with `pagination` prop.\n\n### Table will return to first page when filter data.\n\nTable total page count usually reduce after filter data, we by default return to first page in case of current page is out of filtered results.\n\nYou may need to keep current page after filtering when fetch data from remote service.\n\nAlso you can use the action from extra param to determine when return to first page.\n\n### Why Table pagination show size changer?\n\nIn order to improve user experience, Pagination show size changer by default when `total > 50`. You can set `showSizeChanger=false` to disable this feature.\n\n### Why Table fully render when state change?\n\nTable can not tell what state used in `columns.render`, so it always need fully render to avoid sync issue. You can use `column.shouldCellUpdate` to control render.\n\n### How should I troubleshoot Table performance issues?\n\nReact DevTools may add extra overhead when profiling complex tables, especially with many rows or cells. If you notice obvious lag, please try disabling React DevTools or testing in a clean browser environment first. If the performance issue can still be reproduced in a normal runtime, feel free to provide a minimal reproduction so we can continue to investigate.\n\n### How to handle fixed column display over the mask layout?\n\nFixed column use `z-index` to make it over other columns. You will find sometimes fixed columns also over your mask layout. You can set `z-index` on your mask layout to resolve.\n\n### How to custom render Table Checkbox (For example, adding Tooltip)?\n\nYou can use `rowSelection.renderCell` to custom render Table Checkbox.\n\n### Why does components.body.wrapper or components.body.row report an error when virtual is enabled?\n\nBecause virtual table needs to get its ref to do some calculations, so you need to use `React.forwardRef` wrapper and pass the ref to the dom. Like this:\n\n", "```tsx\nconst EditableRow = React.forwardRef<HTMLTableRowElement, EditableRowProps>(\n  ({ index, ...props }, ref) => {\n    const [form] = Form.useForm();\n    return (\n      <Form form={form} component={false}>\n        <EditableContext.Provider value={form}>\n          <tr {...props} ref={ref} />\n        </EditableContext.Provider>\n      </Form>\n    );\n  },\n);\n```", vi ? "\n\nVới các trường hợp có chiều cao hàng cố định và cuộn dọc, bạn có thể dùng cách sau:\n\n" : "\n\nFor scenarios with fixed row heights and vertical scrolling, you can use the following method:\n\n", "```tsx\n<Table\n  //@ts-ignore // This property is not exported, but it can be passed through to the internal virtual scrolling\n  listItemHeight={36} // This helps virtual scrolling calculate the height correctly, with each row fixed at 36px\n/>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Table",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Bảng hiển thị dữ liệu theo các hàng." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"bordered":true,"pagination":false,"columns":[{"title":"Dish","dataIndex":"dish","key":"dish"},{"title":"Price","dataIndex":"price","key":"price"}],"dataSource":[{"key":"1","dish":"Pho","price":"45.000 ₫"},{"key":"2","dish":"Banh mi","price":"25.000 ₫"}]},
  argTypes: {"bordered":{"description":"Whether to show all table borders","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"column":{"description":"Shared props applied to columns when the same property is not defined on the column itself","table":{"type":{"summary":"Partial<ColumnType>"}},"control":false},"columns":{"description":"Columns of table","table":{"type":{"summary":"ColumnsType[]"}},"control":{"type":"object"}},"components":{"description":"Override default table elements","table":{"type":{"summary":"TableComponents"}},"control":false},"dataSource":{"description":"Data record array to be displayed","table":{"type":{"summary":"object[]"}},"control":{"type":"object"}},"expandable":{"description":"Config expandable content","table":{"type":{"summary":"expandable"}},"control":false},"footer":{"description":"Table footer renderer","table":{"type":{"summary":"function(currentPageData)"}},"control":false},"getPopupContainer":{"description":"The render container of dropdowns in table","table":{"type":{"summary":"(triggerNode) => HTMLElement"},"defaultValue":{"summary":"() => TableHtmlElement"}},"control":false},"loading":{"description":"Loading status of table","table":{"type":{"summary":"boolean | Spin Props"},"defaultValue":{"summary":"false"}},"control":false},"locale":{"description":"The i18n text including filter, sort, empty text, etc","table":{"type":{"summary":"object"},"defaultValue":{"summary":"Default Value"}},"control":{"type":"object"}},"pagination":{"description":"Config of pagination. You can ref table pagination [config](#pagination) or full `pagination` document, hide it by setting it to `false`","table":{"type":{"summary":"object | false"}},"control":{"type":"object"}},"rowClassName":{"description":"Row's className","table":{"type":{"summary":"function(record, index): string"}},"control":false},"rowKey":{"description":"Row's unique key, could be a string or function that returns a string","table":{"type":{"summary":"string | function(record): string"},"defaultValue":{"summary":"key"}},"control":false},"rowSelection":{"description":"Row selection [config](#rowselection)","table":{"type":{"summary":"object"}},"control":{"type":"object"}},"rowHoverable":{"description":"Row hover","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"scroll":{"description":"Whether the table can be scrollable, [config](#scroll)","table":{"type":{"summary":"object"}},"control":{"type":"object"}},"showHeader":{"description":"Whether to show table header","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"showSorterTooltip":{"description":"The header show next sorter direction tooltip. It will be set as the property of Tooltip if its type is object","table":{"type":{"summary":"boolean | Tooltip props & {target?: 'full-header' | 'sorter-icon' }"},"defaultValue":{"summary":"{ target: 'full-header' }"}},"control":{"type":"object"}},"size":{"description":"Size of table","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"large"}},"control":{"type":"select"},"options":["large","medium","small"]},"sortDirections":{"description":"Supported sort way, could be `ascend`, `descend`","table":{"type":{"summary":"Array"},"defaultValue":{"summary":"[ascend, descend]"}},"control":false},"sticky":{"description":"Set sticky header and scroll bar","table":{"type":{"summary":"boolean | {offsetHeader?: number, offsetScroll?: number, getContainer?: () => HTMLElement}"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"summary":{"description":"Summary content","table":{"type":{"summary":"(currentData) => ReactNode"}},"control":false},"tableLayout":{"description":"The [table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout) attribute of table element","table":{"type":{"summary":"- | auto | fixed"},"defaultValue":{"summary":"- / fixed when header/columns are fixed, or using column.ellipsis"}},"control":false},"title":{"description":"Table title renderer","table":{"type":{"summary":"function(currentPageData)"}},"control":false},"virtual":{"description":"Support virtual list","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"onChange":{"description":"Callback executed when pagination, filters or sorter is changed","table":{"type":{"summary":"function(pagination, filters, sorter, extra: { currentDataSource: [], action: paginate | sort | filter })"}},"action":"onChange"},"onHeaderRow":{"description":"Set props on per header row","table":{"type":{"summary":"function(columns, index)"}},"action":"onHeaderRow"},"onRow":{"description":"Set props on per row","table":{"type":{"summary":"function(record, index)"}},"action":"onRow"},"onScroll":{"description":"Triggered when the table body is scrolled. Note that only vertical scrolling will trigger the event when `virtual`","table":{"type":{"summary":"function(event)"}},"action":"onScroll"}},
  render: (args) => <Table {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Table, 'Table']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic Usage */
export const BasicUsage: Story = {
  name: "Basic Usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Bảng đơn giản kèm các thao tác." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** JSX style API */
export const JSXStyleAPI: Story = {
  name: "JSX style API",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Dùng API kiểu JSX\n\n> Vì đây chỉ là cú pháp rút gọn cho prop `columns`, bạn không thể kết hợp `Column` và `ColumnGroup` với các component khác." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** selection */
export const Selection: Story = {
  name: "selection",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Có thể chọn hàng bằng cách biến cột đầu tiên thành cột chọn. Bạn có thể dùng `rowSelection.type` để đặt kiểu chọn. Mặc định là `checkbox`.\n\n> Theo mặc định, việc chọn xảy ra khi nhấn vào checkbox." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Selection and operation */
export const SelectionAndOperation: Story = {
  name: "Selection and operation",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Để thực hiện thao tác và xoá lựa chọn sau khi chọn một số hàng, hãy dùng `rowSelection.selectedRowKeys` để điều khiển các hàng được chọn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom selection */
export const CustomSelection: Story = {
  name: "Custom selection",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Dùng `rowSelection.selections` để tuỳ chỉnh các lựa chọn, mặc định không có dropdown chọn, đặt là `true` để hiển thị các lựa chọn mặc định." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Filter and sorter */
export const FilterAndSorter: Story = {
  name: "Filter and sorter",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng `filters` để tạo menu lọc trong các cột, `onFilter` để xác định kết quả lọc, `filterMultiple` để cho biết chọn nhiều hay chọn một, `filterOnClose` để chỉ định có kích hoạt lọc khi menu lọc đóng hay không.\n\nDùng `defaultFilteredValue` để một cột được lọc theo mặc định.\n\nDùng `sorter` để cột có thể sắp xếp. `sorter` có thể là một hàm dạng `sorter: function(rowA, rowB) { ... }` để sắp xếp dữ liệu ở local.\n\n`sortDirections: ['ascend', 'descend']` định nghĩa các cách sắp xếp khả dụng cho từng cột, khi đặt trên props của table thì có hiệu lực với mọi cột. Bạn có thể đặt là `['ascend', 'descend', 'ascend']` để sorter không quay về trạng thái mặc định.\n\nDùng `defaultSortOrder` để một cột được sắp xếp theo mặc định.\n\nNếu `sortOrder` hoặc `defaultSortOrder` được chỉ định với giá trị `ascend` hoặc `descend`, bạn có thể truy cập giá trị này bên trong hàm truyền cho `sorter` như đã nêu ở trên. Hàm đó có thể có dạng: `function(a, b, sortOrder) { ... }`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Filter in Tree */
export const FilterInTree: Story = {
  name: "Filter in Tree",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng `filterMode` để đổi giao diện lọc mặc định, các tuỳ chọn: `menu` (mặc định) và `tree`.\n\n> `filterSearch` dùng để cho phép tìm kiếm trong các mục của dropdown lọc." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Filter search */
export const FilterSearch: Story = {
  name: "Filter search",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "`filterSearch` dùng để bật tìm kiếm trong các mục lọc, và bạn có thể đặt phương thức lọc tuỳ chỉnh qua `filterSearch:(input, record) => boolean`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Multiple sorter */
export const MultipleSorter: Story = {
  name: "Multiple sorter",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "`column.sorter` hỗ trợ `multiple` để cấu hình độ ưu tiên của các cột sắp xếp. Dùng `sorter.compare` để tuỳ chỉnh hàm so sánh. Bạn cũng có thể để trống để chỉ dùng phần tương tác." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Reset filters and sorters */
export const ResetFiltersAndSorters: Story = {
  name: "Reset filters and sorters",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Điều khiển bộ lọc và sorter bằng `filteredValue` và `sortOrder`.\n\n> 1. Định nghĩa `filteredValue` hoặc `sortOrder` nghĩa là đang ở chế độ controlled.\n> 2. Đảm bảo `sortOrder` chỉ được gán cho một cột.\n> 3. `column.key` là bắt buộc." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Customized filter panel */
export const CustomizedFilterPanel: Story = {
  name: "Customized filter panel",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Triển khai ví dụ tìm kiếm cột tuỳ chỉnh qua `filterDropdown`.\n\nThêm tham số kiểu `boolean` là `closeDropdown` vào hàm `clearFilters`. Có đóng menu lọc hay không, mặc định là `true`. Thêm tham số kiểu `boolean` là `confirm` để xoá xem có gửi tuỳ chọn khi lọc hay không. Mặc định là `true`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Ajax */
export const Ajax: Story = {
  name: "Ajax",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ này cho thấy cách lấy và hiển thị dữ liệu từ server từ xa, và cách triển khai lọc và sắp xếp ở phía server bằng cách gửi các tham số liên quan lên server.\n\nĐặt `rowSelection.preserveSelectedRowKeys` để giữ `key` khi bật chọn hàng.\n\n**Lưu ý: ví dụ này dùng API giả lập chạy ngay trong trang, không gọi máy chủ ngoài.**" },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** size */
export const Size: Story = {
  name: "size",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Có hai kích thước bảng gọn: `medium` và `small`. Kích thước `small` chỉ dùng trong Modal." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** border, title and footer */
export const BorderTitleAndFooter: Story = {
  name: "border, title and footer",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Thêm viền, tiêu đề và footer cho bảng." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Expandable Row */
export const ExpandableRow: Story = {
  name: "Expandable Row",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Khi có quá nhiều thông tin cần hiển thị mà bảng không thể hiển thị hết cùng lúc." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Order Specific Column */
export const OrderSpecificColumn: Story = {
  name: "Order Specific Column",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể điều khiển thứ tự của cột mở rộng và cột chọn bằng `Table.EXPAND_COLUMN` và `Table.SELECTION_COLUMN`." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** colSpan and rowSpan */
export const ColSpanAndRowSpan: Story = {
  name: "colSpan and rowSpan",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Tiêu đề cột của bảng hỗ trợ `colSpan` được đặt trong `column`.\n\nÔ của bảng hỗ trợ `colSpan` và `rowSpan` được đặt trong object mà onCell trả về. Khi một trong hai được đặt là `0`, ô đó sẽ không được render." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}

/** Tree data */
export const TreeData: Story = {
  name: "Tree data",
  render: () => <Demo17 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị dữ liệu dạng cây trong Table khi dataSource có trường khoá `children`, hãy thử tuỳ chỉnh thuộc tính `childrenColumnName` để tránh cấu trúc bảng dạng cây.\n\nBạn có thể điều khiển độ rộng thụt lề bằng cách đặt `indentSize`." },
      source: { code: Demo17Source, language: 'tsx' },
    },
  },
}

/** Fixed Header */
export const FixedHeader: Story = {
  name: "Fixed Header",
  render: () => <Demo18 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị lượng lớn dữ liệu trong vùng có thể cuộn.\n\n> Hãy chỉ định độ rộng của các cột nếu header và ô không thẳng hàng. Nếu độ rộng đã chỉ định không có tác dụng hoặc có khoảng hở giữa các cột, hãy thử để ít nhất một cột không có độ rộng để khớp với bố cục linh hoạt, hoặc đảm bảo không có từ quá dài làm vỡ bố cục bảng." },
      source: { code: Demo18Source, language: 'tsx' },
    },
  },
}

/** Auto height */
export const AutoHeight: Story = {
  name: "Auto height",
  render: () => <Demo19 />,
  parameters: {
    docs: {
      description: { story: "Bọc Table để nó luôn tự động lấp đầy chiều cao của container." },
      source: { code: Demo19Source, language: 'tsx' },
    },
  },
}

/** Fixed Columns */
export const FixedColumns: Story = {
  name: "Fixed Columns",
  render: () => <Demo20 />,
  parameters: {
    docs: {
      description: { story: "Để cố định một số cột và cuộn bên trong các cột khác, bạn phải đặt `scroll.x` cùng lúc.\n\n> Hãy chỉ định độ rộng của các cột nếu header và ô không thẳng hàng. Nếu độ rộng đã chỉ định không có tác dụng hoặc có khoảng hở giữa các cột, hãy thử để ít nhất một cột không có độ rộng để khớp với bố cục linh hoạt, hoặc đảm bảo không có từ quá dài làm vỡ bố cục bảng.\n>\n> Nên dùng giá trị cố định lớn hơn độ rộng của bảng cho `scroll.x`. Tổng độ rộng của các cột không cố định không nên lớn hơn `scroll.x`." },
      source: { code: Demo20Source, language: 'tsx' },
    },
  },
}

/** Stack Fixed Columns */
export const StackFixedColumns: Story = {
  name: "Stack Fixed Columns",
  render: () => <Demo21 />,
  parameters: {
    docs: {
      description: { story: "Cột chỉ được cố định khi cuộn qua một khoảng nhất định, và cuộn tiếp để xếp chồng các cột khác. Nên dùng cùng `bordered`." },
      source: { code: Demo21Source, language: 'tsx' },
    },
  },
}

/** Fixed Columns and Header */
export const FixedColumnsAndHeader: Story = {
  name: "Fixed Columns and Header",
  render: () => <Demo22 />,
  parameters: {
    docs: {
      description: { story: "Giải pháp hiển thị lượng lớn dữ liệu với các cột dài.\n\n> Hãy chỉ định độ rộng của các cột nếu header và ô không thẳng hàng. Nếu độ rộng đã chỉ định không có tác dụng hoặc có khoảng hở giữa các cột, hãy thử để ít nhất một cột không có độ rộng để khớp với bố cục linh hoạt, hoặc đảm bảo không có từ quá dài làm vỡ bố cục bảng.\n>\n> Nên dùng giá trị cố định lớn hơn độ rộng của bảng cho `scroll.x`. Tổng độ rộng của các cột không cố định không nên lớn hơn `scroll.x`." },
      source: { code: Demo22Source, language: 'tsx' },
    },
  },
}

/** Hidden Columns */
export const HiddenColumns: Story = {
  name: "Hidden Columns",
  render: () => <Demo23 />,
  parameters: {
    docs: {
      description: { story: "Ẩn cột bằng `hidden`." },
      source: { code: Demo23Source, language: 'tsx' },
    },
  },
}

/** Grouping table head */
export const GroupingTableHead: Story = {
  name: "Grouping table head",
  render: () => <Demo24 />,
  parameters: {
    docs: {
      description: { story: "Nhóm header của bảng bằng `columns[n].children`." },
      source: { code: Demo24Source, language: 'tsx' },
    },
  },
}

/** Editable Cells */
export const EditableCells: Story = {
  name: "Editable Cells",
  render: () => <Demo25 />,
  parameters: {
    docs: {
      description: { story: "Bảng có ô chỉnh sửa được. Khi dùng cùng `shouldCellUpdate`, hãy chú ý đến closure." },
      source: { code: Demo25Source, language: 'tsx' },
    },
  },
}

/** Editable Rows */
export const EditableRows: Story = {
  name: "Editable Rows",
  render: () => <Demo26 />,
  parameters: {
    docs: {
      description: { story: "Bảng có hàng chỉnh sửa được." },
      source: { code: Demo26Source, language: 'tsx' },
    },
  },
}

/** Nested tables */
export const NestedTables: Story = {
  name: "Nested tables",
  render: () => <Demo27 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị thông tin chi tiết hơn của từng hàng." },
      source: { code: Demo27Source, language: 'tsx' },
    },
  },
}

/** Drag sorting */
export const DragSorting: Story = {
  name: "Drag sorting",
  render: () => <Demo28 />,
  parameters: {
    docs: {
      description: { story: "Bằng cách dùng `components`, chúng ta có thể tích hợp bảng với [dnd-kit](https://github.com/clauderic/dnd-kit) để triển khai chức năng kéo thả sắp xếp." },
      source: { code: Demo28Source, language: 'tsx' },
    },
  },
}

/** Drag Column sorting */
export const DragColumnSorting: Story = {
  name: "Drag Column sorting",
  render: () => <Demo29 />,
  parameters: {
    docs: {
      description: { story: "Bằng cách dùng `components`, chúng ta có thể tích hợp bảng với [dnd-kit](https://github.com/clauderic/dnd-kit) để triển khai chức năng kéo thả sắp xếp cột." },
      source: { code: Demo29Source, language: 'tsx' },
    },
  },
}

/** Drag sorting with handler */
export const DragSortingWithHandler: Story = {
  name: "Drag sorting with handler",
  render: () => <Demo30 />,
  parameters: {
    docs: {
      description: { story: "Ngoài ra, bạn có thể triển khai kéo thả sắp xếp bằng tay cầm (handler) với [dnd-kit](https://github.com/clauderic/dnd-kit)." },
      source: { code: Demo30Source, language: 'tsx' },
    },
  },
}

/** ellipsis column */
export const EllipsisColumn: Story = {
  name: "ellipsis column",
  render: () => <Demo31 />,
  parameters: {
    docs: {
      description: { story: "Cắt bớt nội dung ô bằng dấu ba chấm bằng cách đặt `column.ellipsis`.\n\n> Hiện chưa thể cắt bớt header của bảng có sorter và bộ lọc." },
      source: { code: Demo31Source, language: 'tsx' },
    },
  },
}

/** Shared column props */
export const SharedColumnProps: Story = {
  name: "Shared column props",
  render: () => <Demo32 />,
  parameters: {
    docs: {
      description: { story: "Dùng `column` để đặt các props cột dùng chung cho bảng và ghi đè theo từng cột khi cần." },
      source: { code: Demo32Source, language: 'tsx' },
    },
  },
}

/** ellipsis column custom tooltip */
export const EllipsisColumnCustomTooltip: Story = {
  name: "ellipsis column custom tooltip",
  render: () => <Demo33 />,
  parameters: {
    docs: {
      description: { story: "Cắt bớt nội dung ô bằng dấu ba chấm bằng cách đặt `column.ellipsis.showTitle`, dùng `Tooltip` thay cho thuộc tính title của html." },
      source: { code: Demo33Source, language: 'tsx' },
    },
  },
}

/** Custom empty */
export const CustomEmpty: Story = {
  name: "Custom empty",
  render: () => <Demo34 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh trạng thái rỗng." },
      source: { code: Demo34Source, language: 'tsx' },
    },
  },
}

/** Summary */
export const Summary: Story = {
  name: "Summary",
  render: () => <Demo35 />,
  parameters: {
    docs: {
      description: { story: "Đặt nội dung tổng kết bằng prop `summary`. Đồng bộ trạng thái cố định của cột với `Table.Summary.Cell`. Bạn có thể cố định bằng cách đặt prop `fixed` của `Table.Summary`." },
      source: { code: Demo35Source, language: 'tsx' },
    },
  },
}

/** Virtual list */
export const VirtualList: Story = {
  name: "Virtual list",
  render: () => <Demo36 />,
  parameters: {
    docs: {
      description: { story: "Đặt `virtual` để bật cuộn ảo, đồng thời phải đặt `scroll.x` và `scroll.y` cùng lúc với kiểu `number`." },
      source: { code: Demo36Source, language: 'tsx' },
    },
  },
}

/** Responsive */
export const Responsive: Story = {
  name: "Responsive",
  render: () => <Demo37 />,
  parameters: {
    docs: {
      description: { story: "Cột responsive." },
      source: { code: Demo37Source, language: 'tsx' },
    },
  },
}

/** Pagination Settings */
export const PaginationSettings: Story = {
  name: "Pagination Settings",
  render: () => <Demo38 />,
  parameters: {
    docs: {
      description: { story: "Cài đặt phân trang của bảng." },
      source: { code: Demo38Source, language: 'tsx' },
    },
  },
}

/** Fixed header and scroll bar with the page */
export const FixedHeaderAndScrollBarWithThePage: Story = {
  name: "Fixed header and scroll bar with the page",
  render: () => <Demo39 />,
  parameters: {
    docs: {
      description: { story: "Với bảng dài, cần cuộn để xem header và thanh cuộn, khi đó bạn có thể đặt header và thanh cuộn cố định để chúng đi theo trang." },
      source: { code: Demo39Source, language: 'tsx' },
    },
  },
}

/** Dynamic Settings */
export const DynamicSettings: Story = {
  name: "Dynamic Settings",
  render: () => <Demo40 />,
  parameters: {
    docs: {
      description: { story: "Chọn các cài đặt khác nhau để xem kết quả." },
      source: { code: Demo40Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo41 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Table bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo41Source, language: 'tsx' },
    },
  },
}
