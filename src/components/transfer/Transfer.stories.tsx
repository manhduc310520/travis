// Docs page and examples: transfer. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/oneWay"
import Demo1Source from "./demo/oneWay.tsx?raw"
import Demo2 from "./demo/search"
import Demo2Source from "./demo/search.tsx?raw"
import Demo3 from "./demo/advanced"
import Demo3Source from "./demo/advanced.tsx?raw"
import Demo4 from "./demo/custom-item"
import Demo4Source from "./demo/custom-item.tsx?raw"
import Demo5 from "./demo/actions"
import Demo5Source from "./demo/actions.tsx?raw"
import Demo6 from "./demo/large-data"
import Demo6Source from "./demo/large-data.tsx?raw"
import Demo7 from "./demo/table-transfer"
import Demo7Source from "./demo/table-transfer.tsx?raw"
import Demo8 from "./demo/tree-transfer"
import Demo8Source from "./demo/tree-transfer.tsx?raw"
import Demo9 from "./demo/status"
import Demo9Source from "./demo/status.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hộp chọn chuyển qua lại giữa hai cột." : "Double column transfer choice box."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Về bản chất đây là một control chọn, dùng để chọn nhiều mục.\n- Transfer có thể hiển thị nhiều thông tin hơn cho các mục và chiếm nhiều không gian hơn.\n\nChuyển các phần tử giữa hai cột một cách trực quan và hiệu quả.\n\nCó thể chọn một hoặc nhiều phần tử từ một trong hai cột, bấm nút `direction` tương ứng là hoàn tất việc chuyển. Cột bên trái được coi là `source` và cột bên phải được coi là `target`. Như bạn thấy, các tên này được phản ánh trong API.\n\n> lưu ý: Transfer là component controlled, không hỗ trợ chế độ uncontrolled.\n\n## Ví dụ" : "## When To Use\n\n- It is a select control essentially which can be used for selecting multiple items.\n- Transfer can display more information for items and take up more space.\n\nTransfer the elements between two columns in an intuitive and efficient way.\n\nOne or more elements can be selected from either column, one click on the proper `direction` button, and the transfer is done. The left column is considered the `source` and the right column is considered the `target`. As you can see, these names are reflected in the API.\n\n> notice: Transfer is a controlled component, uncontrolled mode is not supported.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="transfer-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất của `Transfer` là cung cấp dữ liệu nguồn và mảng key đích, cùng với hàm render và một số hàm callback." : "The most basic usage of `Transfer` involves providing the source data and target keys arrays, plus the rendering and some callback functions."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-oneway" title="One Way" of={OneWay} code={Demo1Source}>
        <DocMarkdown>{vi ? "Dùng `oneWay` để Transfer chuyển theo kiểu một chiều." : "Use `oneWay` to make Transfer the one way style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-search" title="Search" of={Search} code={Demo2Source}>
        <DocMarkdown>{vi ? "Transfer có ô tìm kiếm." : "Transfer with a search box."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-advanced" title="Advanced" of={Advanced} code={Demo3Source}>
        <DocMarkdown>{vi ? "Cách dùng nâng cao của Transfer.\n\nBạn có thể tuỳ chỉnh nhãn của các nút chuyển, chiều rộng và chiều cao của các cột, và nội dung hiển thị ở footer." : "Advanced Usage of Transfer.\n\nYou can customize the labels of the transfer buttons, the width and height of the columns, and what should be displayed in the footer."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-custom-item" title="Custom datasource" of={CustomDatasource} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh từng mục Transfer, cho phép render datasource phức tạp." : "Customize each Transfer Item, allowing you to render a complex datasource."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-actions" title="Custom Actions" of={CustomActions} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh các thao tác bằng prop `actions`. Ví dụ này minh hoạ cách tuỳ chỉnh actions, bao gồm xử lý trạng thái vô hiệu hoá và đang tải.\n\nKhi `actions` là mảng string, sẽ dùng component Button mặc định và đặt các string làm văn bản nút.\n\nKhi `actions` là mảng phần tử React, các phần tử này sẽ được dùng trực tiếp làm nút thao tác, cho phép dùng component nút tuỳ chỉnh, chẳng hạn nút có trạng thái đang tải trong ví dụ này.\n\nLưu ý:\n\n1. Khi dùng nút tuỳ chỉnh, component Transfer sẽ tự xử lý trạng thái vô hiệu hoá và sự kiện click của nút.\n2. Bạn có thể thêm thuộc tính `disabled` vào nút tuỳ chỉnh để điều khiển trạng thái vô hiệu hoá của nó.\n3. Bạn có thể thêm handler sự kiện `onClick` vào nút tuỳ chỉnh, handler này sẽ được gộp với handler bên trong của component Transfer." : "You can customize operations with the `actions` prop. This example demonstrates how to customize actions, including handling disabled and loading states.\n\nWhen `actions` is an array of strings, it will use the default Button component and set the strings as button text.\n\nWhen `actions` is an array of React elements, it will use these elements directly as action buttons, allowing you to use custom button components, such as buttons with loading state in this example.\n\nNote:\n\n1. When using custom buttons, the Transfer component will automatically handle the button's disabled state and click events.\n2. You can add a `disabled` property to your custom button to control its disabled state.\n3. You can add an `onClick` event handler to your custom button, which will be merged with the Transfer component's internal handler."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-large-data" title="Pagination" of={Pagination} code={Demo6Source}>
        <DocMarkdown>{vi ? "Lưu trữ số lượng lớn mục với phân trang." : "Store a large amount of items with pagination."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-table-transfer" title="Table Transfer" of={TableTransfer} code={Demo7Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh danh sách render bằng component Table." : "Customize the render list with a Table component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-tree-transfer" title="Tree Transfer" of={TreeTransfer} code={Demo8Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh danh sách render bằng component Tree." : "Customize the render list with a Tree component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-status" title="Status" of={Status} code={Demo9Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho Transfer bằng `status`, có thể là `error` hoặc `warning`." : "Add status to Transfer with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="transfer-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Transfer bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Transfers by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Transfer\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| actions | Tập các thao tác được sắp xếp từ trên xuống dưới. Khi truyền mảng string, sẽ dùng các nút mặc định; khi truyền mảng ReactNode, sẽ dùng các phần tử tuỳ chỉnh | ReactNode\\[] | \\[`>`, `<`] | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dataSource | Dùng để đặt dữ liệu nguồn. Các phần tử trong mảng này sẽ xuất hiện ở cột bên trái, trừ những phần tử có key nằm trong prop `targetKeys` | RecordType extends TransferItem = TransferItem\\[] | \\[] | × |\n| disabled | Có vô hiệu hoá transfer hay không | boolean | false | × |\n| selectionsIcon | icon dropdown tuỳ chỉnh | React.ReactNode |  | ✓ |\n| filterOption | Hàm quyết định một mục có hiển thị trong danh sách kết quả tìm kiếm hay không, chỉ hoạt động khi tìm kiếm, (cũng nhận `direction`) | (inputValue, option, direction: `left` \\| `right`): boolean | - | × |\n| footer | Hàm dùng để render footer | (props, { direction }) => ReactNode | - | × |\n| locale | Văn bản i18n gồm filter, văn bản rỗng, đơn vị mục, v.v. | { itemUnit: string; itemsUnit: string; searchPlaceholder: string; notFoundContent: ReactNode \\| ReactNode[]; } | { itemUnit: `item`, itemsUnit: `items`, notFoundContent: `No data`, searchPlaceholder: `Search here` } | × |\n| oneWay | Hiển thị theo kiểu một chiều | boolean | false | × |\n| pagination | Dùng phân trang. Không hoạt động trong render props | boolean \\| { pageSize: number, simple: boolean, showSizeChanger?: boolean, showLessItems?: boolean } | false | × |\n| render | Hàm tạo mục hiển thị trong một cột. Dựa trên một record (phần tử của mảng dataSource), hàm này nên trả về một phần tử React được tạo từ record đó. Ngoài ra, nó có thể trả về một object thuần với `value` và `label`, `label` là phần tử React còn `value` dùng cho title | (record) => ReactNode | - | × |\n| selectAllLabels | Tập nhãn tuỳ chỉnh cho các checkbox chọn tất cả ở header | (ReactNode \\| (info: { selectedCount: number, totalCount: number }) => ReactNode)\\[] | - | × |\n| selectedKeys | Tập key của các mục đã chọn | string\\[] \\| number\\[] | \\[] | × |\n| showSearch | Nếu có, hiển thị ô tìm kiếm ở mỗi cột | boolean \\| { placeholder:string,defaultValue:string } | false | × |\n| showSelectAll | Hiển thị checkbox chọn tất cả ở header | boolean | true | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| targetKeys | Tập key của các phần tử được liệt kê ở cột bên phải | string\\[] \\| number\\[] | \\[] | × |\n| titles | Tập tiêu đề được sắp xếp từ trái sang phải | ReactNode\\[] | - | × |\n| onChange | Hàm callback chạy khi việc chuyển giữa các cột hoàn tất | (targetKeys, direction, moveKeys): void | - | × |\n| onScroll | Hàm callback chạy khi cuộn danh sách lựa chọn | (direction, event): void | - | × |\n| onSearch | Hàm callback chạy khi ô tìm kiếm thay đổi | (direction: `left` \\| `right`, value: string): void | - | × |\n| onSelectChange | Hàm callback chạy khi các mục được chọn thay đổi | (sourceSelectedKeys, targetSelectedKeys): void | - | × |\n\n### Props của Render\n\nTransfer nhận `children` để tuỳ chỉnh danh sách render, dùng các props sau:\n\n| Thuộc tính | Mô tả | Kiểu |\n| --- | --- | --- |\n| direction | Hướng render của danh sách | `left` \\| `right` |\n| disabled | Có vô hiệu hoá danh sách hay không | boolean |\n| filteredItems | Các mục đã lọc | RecordType\\[] |\n| selectedKeys | Các mục đã chọn | string\\[] \\| number\\[] |\n| onItemSelect | Chọn một mục | (key: string \\| number, selected: boolean) |\n| onItemSelectAll | Chọn một nhóm mục | (keys: string\\[] \\| number\\[], selected: boolean) |\n\n#### Ví dụ\n\n" : "## API\n\n### Transfer\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| actions | A set of operations that are sorted from top to bottom. When an array of strings is provided, default buttons will be used; when an array of ReactNode is provided, custom elements will be used | ReactNode\\[] | \\[`>`, `<`] | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| dataSource | Used for setting the source data. The elements that are part of this array will be present the left column. Except the elements whose keys are included in `targetKeys` prop | RecordType extends TransferItem = TransferItem\\[] | \\[] | × |\n| disabled | Whether disabled transfer | boolean | false | × |\n| selectionsIcon | custom dropdown icon | React.ReactNode |  | ✓ |\n| filterOption | A function to determine whether an item should show in search result list, only works when searching, (also receives `direction`) | (inputValue, option, direction: `left` \\| `right`): boolean | - | × |\n| footer | A function used for rendering the footer | (props, { direction }) => ReactNode | - | × |\n| locale | The i18n text including filter, empty text, item unit, etc | { itemUnit: string; itemsUnit: string; searchPlaceholder: string; notFoundContent: ReactNode \\| ReactNode[]; } | { itemUnit: `item`, itemsUnit: `items`, notFoundContent: `No data`, searchPlaceholder: `Search here` } | × |\n| oneWay | Display as single direction style | boolean | false | × |\n| pagination | Use pagination. Not work in render props | boolean \\| { pageSize: number, simple: boolean, showSizeChanger?: boolean, showLessItems?: boolean } | false | × |\n| render | The function to generate the item shown on a column. Based on an record (element of the dataSource array), this function should return a React element which is generated from that record. Also, it can return a plain object with `value` and `label`, `label` is a React element and `value` is for title | (record) => ReactNode | - | × |\n| selectAllLabels | A set of customized labels for select all checkboxes on the header | (ReactNode \\| (info: { selectedCount: number, totalCount: number }) => ReactNode)\\[] | - | × |\n| selectedKeys | A set of keys of selected items | string\\[] \\| number\\[] | \\[] | × |\n| showSearch | If included, a search box is shown on each column | boolean \\| { placeholder:string,defaultValue:string } | false | × |\n| showSelectAll | Show select all checkbox on the header | boolean | true | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| targetKeys | A set of keys of elements that are listed on the right column | string\\[] \\| number\\[] | \\[] | × |\n| titles | A set of titles that are sorted from left to right | ReactNode\\[] | - | × |\n| onChange | A callback function that is executed when the transfer between columns is complete | (targetKeys, direction, moveKeys): void | - | × |\n| onScroll | A callback function which is executed when scroll options list | (direction, event): void | - | × |\n| onSearch | A callback function which is executed when search field are changed | (direction: `left` \\| `right`, value: string): void | - | × |\n| onSelectChange | A callback function which is executed when selected items are changed | (sourceSelectedKeys, targetSelectedKeys): void | - | × |\n\n### Render Props\n\nTransfer accept `children` to customize render list, using follow props:\n\n| Property | Description | Type |\n| --- | --- | --- |\n| direction | List render direction | `left` \\| `right` |\n| disabled | Disable list or not | boolean |\n| filteredItems | Filtered items | RecordType\\[] |\n| selectedKeys | Selected items | string\\[] \\| number\\[] |\n| onItemSelect | Select item | (key: string \\| number, selected: boolean) |\n| onItemSelectAll | Select a group of items | (keys: string\\[] \\| number\\[], selected: boolean) |\n\n#### example\n\n", "```jsx\n<Transfer {...props}>{(listProps) => <YourComponent {...listProps} />}</Transfer>\n```", vi ? "\n\n## Cảnh báo\n\nTheo [tiêu chuẩn](https://react.dev/learn/rendering-lists#why-does-react-need-keys) của React, key luôn phải được cung cấp trực tiếp cho các phần tử trong mảng. Trong Transfer, key cần được đặt trên các phần tử thuộc mảng `dataSource`. Mặc định, thuộc tính `key` được dùng làm định danh duy nhất.\n\nNếu dữ liệu của bạn không có `key`, hãy dùng `rowKey` để chỉ định key dùng để định danh duy nhất từng phần tử.\n\n" : "\n\n## Warning\n\nAccording to the [standard](https://react.dev/learn/rendering-lists#why-does-react-need-keys) of React, the key should always be supplied directly to the elements in the array. In Transfer, the keys should be set on the elements included in `dataSource` array. By default, `key` property is used as a unique identifier.\n\nIf there's no `key` in your data, you should use `rowKey` to specify the key that will be used to uniquely identify each element.\n\n", "```jsx\n// eg. your primary key is `uid`\nreturn <Transfer rowKey={(record) => record.uid} />;\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Transfer" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### Làm thế nào để lấy và hiển thị dữ liệu từ server từ xa trong cột của Transfer.\n\nĐể giữ đồng bộ số trang, bạn có thể vô hiệu hoá các cột đã chọn mà không xoá lựa chọn." : "## FAQ\n\n### How to support fetch and present data from a remote server in Transfer column.\n\nIn order to keep the page number synchronized, you can disable columns you checked without removing the option."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Transfer",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hộp chọn chuyển qua lại giữa hai cột." } },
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
      description: { story: "Cách dùng cơ bản nhất của `Transfer` là cung cấp dữ liệu nguồn và mảng key đích, cùng với hàm render và một số hàm callback." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** One Way */
export const OneWay: Story = {
  name: "One Way",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Dùng `oneWay` để Transfer chuyển theo kiểu một chiều." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Search */
export const Search: Story = {
  name: "Search",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Transfer có ô tìm kiếm." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Advanced */
export const Advanced: Story = {
  name: "Advanced",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng nâng cao của Transfer.\n\nBạn có thể tuỳ chỉnh nhãn của các nút chuyển, chiều rộng và chiều cao của các cột, và nội dung hiển thị ở footer." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom datasource */
export const CustomDatasource: Story = {
  name: "Custom datasource",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh từng mục Transfer, cho phép render datasource phức tạp." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom Actions */
export const CustomActions: Story = {
  name: "Custom Actions",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh các thao tác bằng prop `actions`. Ví dụ này minh hoạ cách tuỳ chỉnh actions, bao gồm xử lý trạng thái vô hiệu hoá và đang tải.\n\nKhi `actions` là mảng string, sẽ dùng component Button mặc định và đặt các string làm văn bản nút.\n\nKhi `actions` là mảng phần tử React, các phần tử này sẽ được dùng trực tiếp làm nút thao tác, cho phép dùng component nút tuỳ chỉnh, chẳng hạn nút có trạng thái đang tải trong ví dụ này.\n\nLưu ý:\n\n1. Khi dùng nút tuỳ chỉnh, component Transfer sẽ tự xử lý trạng thái vô hiệu hoá và sự kiện click của nút.\n2. Bạn có thể thêm thuộc tính `disabled` vào nút tuỳ chỉnh để điều khiển trạng thái vô hiệu hoá của nó.\n3. Bạn có thể thêm handler sự kiện `onClick` vào nút tuỳ chỉnh, handler này sẽ được gộp với handler bên trong của component Transfer." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Pagination */
export const Pagination: Story = {
  name: "Pagination",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Lưu trữ số lượng lớn mục với phân trang." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Table Transfer */
export const TableTransfer: Story = {
  name: "Table Transfer",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh danh sách render bằng component Table." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Tree Transfer */
export const TreeTransfer: Story = {
  name: "Tree Transfer",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh danh sách render bằng component Tree." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho Transfer bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Transfer bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
