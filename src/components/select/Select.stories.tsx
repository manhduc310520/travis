// Docs page and examples: select. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import { Select } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/search"
import Demo1Source from "./demo/search.tsx?raw"
import Demo2 from "./demo/search-filter-option"
import Demo2Source from "./demo/search-filter-option.tsx?raw"
import Demo3 from "./demo/search-multi-field"
import Demo3Source from "./demo/search-multi-field.tsx?raw"
import Demo4 from "./demo/multiple"
import Demo4Source from "./demo/multiple.tsx?raw"
import Demo5 from "./demo/size"
import Demo5Source from "./demo/size.tsx?raw"
import Demo6 from "./demo/option-render"
import Demo6Source from "./demo/option-render.tsx?raw"
import Demo7 from "./demo/search-sort"
import Demo7Source from "./demo/search-sort.tsx?raw"
import Demo8 from "./demo/tags"
import Demo8Source from "./demo/tags.tsx?raw"
import Demo9 from "./demo/optgroup"
import Demo9Source from "./demo/optgroup.tsx?raw"
import Demo10 from "./demo/coordinate"
import Demo10Source from "./demo/coordinate.tsx?raw"
import Demo11 from "./demo/label-in-value"
import Demo11Source from "./demo/label-in-value.tsx?raw"
import Demo12 from "./demo/automatic-tokenization"
import Demo12Source from "./demo/automatic-tokenization.tsx?raw"
import Demo13 from "./demo/custom-tokenization"
import Demo13Source from "./demo/custom-tokenization.tsx?raw"
import Demo14 from "./demo/select-users"
import Demo14Source from "./demo/select-users.tsx?raw"
import Demo15 from "./demo/suffix"
import Demo15Source from "./demo/suffix.tsx?raw"
import Demo16 from "./demo/custom-dropdown-menu"
import Demo16Source from "./demo/custom-dropdown-menu.tsx?raw"
import Demo17 from "./demo/hide-selected"
import Demo17Source from "./demo/hide-selected.tsx?raw"
import Demo18 from "./demo/variant"
import Demo18Source from "./demo/variant.tsx?raw"
import Demo19 from "./demo/custom-tag-render"
import Demo19Source from "./demo/custom-tag-render.tsx?raw"
import Demo20 from "./demo/custom-label-render"
import Demo20Source from "./demo/custom-label-render.tsx?raw"
import Demo21 from "./demo/responsive"
import Demo21Source from "./demo/responsive.tsx?raw"
import Demo22 from "./demo/big-data"
import Demo22Source from "./demo/big-data.tsx?raw"
import Demo23 from "./demo/status"
import Demo23Source from "./demo/status.tsx?raw"
import Demo24 from "./demo/placement"
import Demo24Source from "./demo/placement.tsx?raw"
import Demo25 from "./demo/maxCount"
import Demo25Source from "./demo/maxCount.tsx?raw"
import Demo26 from "./demo/style-class"
import Demo26Source from "./demo/style-class.tsx?raw"
import Demo27 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Tuỳ chỉnh icon xoá"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component Select. Hỗ trợ object hoặc function."},"defaultActiveFirstOption":{"description":"Có kích hoạt lựa chọn đầu tiên theo mặc định hay không"},"defaultOpen":{"description":"Trạng thái mở ban đầu của dropdown"},"defaultValue":{"description":"Lựa chọn được chọn ban đầu"},"disabled":{"description":"Có vô hiệu hoá select hay không"},"popupMatchSelectWidth":{"description":"Quyết định menu popup và ô select có cùng chiều rộng hay không. Mặc định đặt `min-width` bằng ô nhập. Sẽ bị bỏ qua khi giá trị nhỏ hơn chiều rộng select. `false` sẽ tắt virtual scroll"},"popupRender":{"description":"Tuỳ chỉnh nội dung dropdown"},"fieldNames":{"description":"Tuỳ chỉnh tên trường label, value, options, groupLabel của node"},"getPopupContainer":{"description":"Node cha mà selector sẽ được render vào. Mặc định là `body`. Khi gặp vấn đề vị trí, hãy thử đổi sang nội dung có thể cuộn và định vị tương đối."},"labelInValue":{"description":"Có nhúng label vào value hay không, đổi định dạng của value từ `string` sang { value: string, label: ReactNode }"},"listHeight":{"description":"Cấu hình chiều cao popup"},"loading":{"description":"Chỉ báo trạng thái đang tải"},"loadingIcon":{"description":"Tuỳ chỉnh icon đang tải"},"maxCount":{"description":"Số mục tối đa có thể chọn, chỉ áp dụng khi `mode` là `multiple` hoặc `tags`"},"maxTagCount":{"description":"Số tag tối đa hiển thị. `responsive` sẽ tốn hiệu năng render"},"maxTagPlaceholder":{"description":"Placeholder cho các tag không được hiển thị"},"maxTagTextLength":{"description":"Độ dài tối đa của văn bản tag được hiển thị"},"menuItemSelectedIcon":{"description":"Icon menuItemSelected tuỳ chỉnh khi chọn nhiều"},"mode":{"description":"Đặt chế độ của Select"},"notFoundContent":{"description":"Chỉ định nội dung hiển thị khi không có kết quả khớp"},"open":{"description":"Trạng thái mở controlled của dropdown"},"optionLabelProp":{"description":"Giá trị prop nào của option sẽ được render làm nội dung của select."},"options":{"description":"Các lựa chọn của select. Hiệu năng tốt hơn so với khai báo bằng jsx"},"optionRender":{"description":"Tuỳ chỉnh cách render các lựa chọn trong dropdown"},"placeholder":{"description":"Placeholder của select"},"placement":{"description":"Vị trí mà hộp chọn bật lên"},"prefix":{"description":"Prefix tuỳ chỉnh"},"removeIcon":{"description":"Icon xoá tuỳ chỉnh"},"showSearch":{"description":"Select có thể tìm kiếm hay không"},"size":{"description":"Kích thước của ô nhập Select"},"status":{"description":"Đặt trạng thái validate"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component Select. Hỗ trợ object hoặc function."},"suffixIcon":{"description":"Icon suffix tuỳ chỉnh. Icon tuỳ chỉnh sẽ không phản hồi thao tác bấm để mở, vì icon được thay thế có thể được thiết kế cho các tương tác khác. Bạn có thể dùng style `pointer-events: none` để bỏ qua"},"tagRender":{"description":"Tuỳ chỉnh cách render tag, chỉ áp dụng khi `mode` là `multiple` hoặc `tags`"},"labelRender":{"description":"Tuỳ chỉnh cách render label đã chọn (định nghĩa LabelInValueType xem LabelInValueType)"},"tokenSeparators":{"description":"Dấu phân cách dùng để tách token, chỉ áp dụng khi `mode=\"tags\"` hoặc `mode=\"multiple\"`"},"value":{"description":"Lựa chọn đang được chọn (coi như một mảng bất biến)"},"variant":{"description":"Biến thể của selector"},"virtual":{"description":"Tắt virtual scroll khi đặt là false"},"onActive":{"description":"Được gọi khi có tương tác bàn phím hoặc chuột"},"onBlur":{"description":"Được gọi khi blur"},"onChange":{"description":"Được gọi khi chọn một lựa chọn hoặc giá trị nhập thay đổi"},"onClear":{"description":"Được gọi khi xoá"},"onDeselect":{"description":"Được gọi khi bỏ chọn một lựa chọn, tham số là value của lựa chọn đã chọn. Chỉ được gọi với `multiple` hoặc `tags`, chỉ có hiệu lực ở chế độ multiple hoặc tags"},"onOpenChange":{"description":"Được gọi khi dropdown mở"},"onFocus":{"description":"Được gọi khi focus"},"onInputKeyDown":{"description":"Được gọi khi nhấn phím"},"onPopupScroll":{"description":"Được gọi khi dropdown cuộn"},"onSelect":{"description":"Được gọi khi một lựa chọn được chọn, các tham số là value (hoặc key) của lựa chọn và instance của lựa chọn"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Menu thả xuống để hiển thị các lựa chọn." : "A dropdown menu for displaying choices."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Menu thả xuống để hiển thị các lựa chọn - một lựa chọn thay thế thanh lịch cho phần tử `<select>` gốc.\n- Nên dùng Radio khi tổng số lựa chọn ít (dưới 5).\n- Bạn có thể cần AutoComplete nếu đang tìm một ô nhập vừa gõ được vừa chọn được.\n\n## Ví dụ" : "## When To Use\n\n- A dropdown menu for displaying choices - an elegant alternative to the native `<select>` element.\n- Utilizing Radio is recommended when there are fewer total options (less than 5).\n- You probably need AutoComplete if you're looking for an input box that can be typed or selected.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="select-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản." : "Basic Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-search" title="Select with search field" of={SelectWithSearchField} code={Demo1Source}>
        <DocMarkdown>{vi ? "Tìm kiếm các lựa chọn khi đang mở rộng." : "Search the options while expanded."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-search-filter-option" title="Custom Search" of={CustomSearch} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh tìm kiếm bằng `filterOption`." : "Customize search using `filterOption`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-search-multi-field" title="Multi field search" of={MultiFieldSearch} code={Demo3Source}>
        <DocMarkdown>{vi ? "Dùng `optionFilterProp` để tìm kiếm trên nhiều trường." : "Use `optionFilterProp` for multi-field search."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-multiple" title="multiple selection" of={MultipleSelection} code={Demo4Source}>
        <DocMarkdown>{vi ? "Chọn nhiều, chọn từ các mục có sẵn." : "Multiple selection, selecting from existing items."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-size" title="Sizes" of={Sizes} code={Demo5Source}>
        <DocMarkdown>{vi ? "Chiều cao của ô nhập trong select mặc định là 32px. Nếu size là large, chiều cao sẽ là 40px, và nếu là small thì là 24px." : "The height of the input field for the select defaults to 32px. If size is set to large, the height will be 40px, and if set to small, 24px."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-option-render" title="Custom dropdown options" of={CustomDropdownOptions} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng `optionRender` để tuỳ chỉnh cách render các lựa chọn trong dropdown" : "Use `optionRender` to customize the rendering dropdown options"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-search-sort" title="Search with sort" of={SearchWithSort} code={Demo7Source}>
        <DocMarkdown>{vi ? "Tìm kiếm các lựa chọn có sắp xếp." : "Search the options with sorting."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-tags" title="Tags" of={Tags} code={Demo8Source}>
        <DocMarkdown>{vi ? "Cho phép người dùng chọn tag từ danh sách hoặc nhập tag tuỳ chỉnh." : "Allow user to select tags from list or input custom tag."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-optgroup" title="Option Group" of={OptionGroup} code={Demo9Source}>
        <DocMarkdown>{vi ? "Dùng `OptGroup` để nhóm các lựa chọn." : "Using `OptGroup` to group the options."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-coordinate" title="coordinate" of={Coordinate} code={Demo10Source}>
        <DocMarkdown>{vi ? "Phối hợp lựa chọn tỉnh và thành phố là một trường hợp thường gặp và minh hoạ cách phối hợp các lựa chọn. Trong trường hợp này, rất khuyên dùng component Cascader." : "Coordinating the selection of provinces and cities is a common use case and demonstrates how selection can be coordinated. Cascader component is strongly recommended in this case."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-label-in-value" title="Get value of selected item" of={GetValueOfSelectedItem} code={Demo11Source}>
        <DocMarkdown>{vi ? "Theo hành vi mặc định, hàm callback `onChange` chỉ lấy được `value` của mục đã chọn. Có thể dùng prop `labelInValue` để lấy thuộc tính `label` của mục đã chọn.\n\n`label` của mục đã chọn sẽ được đóng gói thành một object để truyền vào hàm callback `onChange`." : "As a default behavior, the `onChange` callback can only get the `value` of the selected item. The `labelInValue` prop can be used to get the `label` property of the selected item.\n\nThe `label` of the selected item will be packed as an object for passing to the `onChange` callback."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-automatic-tokenization" title="Automatic tokenization" of={AutomaticTokenization} code={Demo12Source}>
        <DocMarkdown>{vi ? "Thử sao chép `Lucy,Jack` và dán vào ô nhập. Chỉ khả dụng ở chế độ tags và multiple." : "Try to copy `Lucy,Jack` and paste to the input. Only available in tags and multiple mode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-custom-tokenization" title="Custom tokenization" of={CustomTokenization} code={Demo13Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh logic tách token để tách nội dung nhập theo quy tắc của riêng bạn." : "Customize tokenization logic to split input with your own rules."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-select-users" title="Search and Select Users" of={SearchAndSelectUsers} code={Demo14Source}>
        <DocMarkdown>{vi ? "Ví dụ Select chọn nhiều hoàn chỉnh với tìm kiếm từ xa, debounce khi fetch, xử lý thứ tự callback ajax và trạng thái đang tải." : "A complete multiple select sample with remote search, debounce fetch, ajax callback order flow, and loading state."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>lodash</code></p>
      </DemoBox>
      <DemoBox id="select-demo-suffix" title="Prefix and Suffix" of={PrefixAndSuffix} code={Demo15Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh `prefix` và `suffixIcon`." : "Custom `prefix` and `suffixIcon`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-custom-dropdown-menu" title="Custom dropdown" of={CustomDropdown} code={Demo16Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh menu thả xuống qua `popupRender`. Nếu muốn đóng dropdown sau khi bấm vào nội dung tuỳ chỉnh, bạn cần điều khiển prop `open`." : "Customize the dropdown menu via `popupRender`. If you want to close the dropdown after clicking the custom content, you need to control `open` prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-hide-selected" title="Hide Already Selected" of={HideAlreadySelected} code={Demo17Source}>
        <DocMarkdown>{vi ? "Ẩn các lựa chọn đã chọn trong dropdown." : "Hide already selected options in the dropdown."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-variant" title="Variants" of={Variants} code={Demo18Source}>
        <DocMarkdown>{vi ? "Các biến thể của Select, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." : "Variants of Select, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-custom-tag-render" title="Custom Tag Render" of={CustomTagRender} code={Demo19Source}>
        <DocMarkdown>{vi ? "Cho phép tuỳ chỉnh cách render tag." : "Allows for custom rendering of tags."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-custom-label-render" title="Custom Selected Label Render" of={CustomSelectedLabelRender} code={Demo20Source}>
        <DocMarkdown>{vi ? "Cho phép tuỳ chỉnh cách render label đang được chọn, dùng để điền lại giá trị khi lựa chọn tương ứng bị thiếu và không muốn render trực tiếp giá trị." : "Allows custom rendering of the currently selected label, which can be used for value backfill but the corresponding option is missing and does not want to directly render the value."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-responsive" title="Responsive maxTagCount" of={ResponsiveMaxTagCount} code={Demo21Source}>
        <DocMarkdown>{vi ? "Tự động thu gọn thành tag theo kiểu responsive. Không khuyên dùng trong form lớn vì việc tính toán responsive tốn hiệu năng." : "Auto collapse to tag with responsive case. Not recommend use in large form case since responsive calculation has a perf cost."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-big-data" title="Big Data" of={BigData} code={Demo22Source}>
        <DocMarkdown>{vi ? "Select dùng virtual scroll để có hiệu năng tốt hơn, tắt bằng cách đặt `virtual={false}`." : "Select use virtual scroll which get better performance, turn off it by setting `virtual={false}`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-status" title="Status" of={Status} code={Demo23Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho Select bằng `status`, có thể là `error` hoặc `warning`." : "Add status to Select with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-placement" title="Placement" of={Placement} code={Demo24Source}>
        <DocMarkdown>{vi ? "Bạn có thể chỉ định thủ công vị trí của popup qua `placement`." : "You can manually specify the position of the popup via `placement`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-maxcount" title="Max Count" of={MaxCount} code={Demo25Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt prop `maxCount` để giới hạn số mục tối đa được chọn. Khi vượt giới hạn, các lựa chọn sẽ bị vô hiệu hoá." : "You can set the `maxCount` prop to control the max number of items can be selected. When the limit is exceeded, the options will become disabled."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="select-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo26Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Select bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Select by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Props của Select\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Tuỳ chỉnh icon xoá | boolean \\| { clearIcon?: ReactNode } | false | ✓ |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component Select. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultActiveFirstOption | Có kích hoạt lựa chọn đầu tiên theo mặc định hay không | boolean | true | × |\n| defaultOpen | Trạng thái mở ban đầu của dropdown | boolean | - | × |\n| defaultValue | Lựa chọn được chọn ban đầu | string \\| string\\[] \\| <br />number \\| number\\[] \\| <br />LabeledValue \\| LabeledValue\\[] | - | × |\n| disabled | Có vô hiệu hoá select hay không | boolean | false | × |\n| popupMatchSelectWidth | Quyết định menu popup và ô select có cùng chiều rộng hay không. Mặc định đặt `min-width` bằng ô nhập. Sẽ bị bỏ qua khi giá trị nhỏ hơn chiều rộng select. `false` sẽ tắt virtual scroll | boolean \\| number | true | × |\n| popupRender | Tuỳ chỉnh nội dung dropdown | (originNode: ReactElement) => ReactNode | - | × |\n| fieldNames | Tuỳ chỉnh tên trường label, value, options, groupLabel của node | object | { label: `label`, value: `value`, options: `options`, groupLabel: `label` } | × |\n| getPopupContainer | Node cha mà selector sẽ được render vào. Mặc định là `body`. Khi gặp vấn đề vị trí, hãy thử đổi sang nội dung có thể cuộn và định vị tương đối. | function(triggerNode) | () => document.body | × |\n| labelInValue | Có nhúng label vào value hay không, đổi định dạng của value từ `string` sang { value: string, label: ReactNode } | boolean | false | × |\n| listHeight | Cấu hình chiều cao popup | number | 256 | × |\n| loading | Chỉ báo trạng thái đang tải | boolean | false | × |\n| loadingIcon | Tuỳ chỉnh icon đang tải | ReactNode | `<LoadingOutlined spin />` | ✓ |\n| maxCount | Số mục tối đa có thể chọn, chỉ áp dụng khi `mode` là `multiple` hoặc `tags` | number | - | × |\n| maxTagCount | Số tag tối đa hiển thị. `responsive` sẽ tốn hiệu năng render | number \\| `responsive` | - | × |\n| maxTagPlaceholder | Placeholder cho các tag không được hiển thị | ReactNode \\| function(omittedValues) | - | × |\n| maxTagTextLength | Độ dài tối đa của văn bản tag được hiển thị | number | - | × |\n| menuItemSelectedIcon | Icon menuItemSelected tuỳ chỉnh khi chọn nhiều | ReactNode | `<CheckOutlined />` | ✓ |\n| mode | Đặt chế độ của Select | `multiple` \\| `tags` | - | × |\n| notFoundContent | Chỉ định nội dung hiển thị khi không có kết quả khớp | ReactNode | `No data` | × |\n| open | Trạng thái mở controlled của dropdown | boolean | - | × |\n| optionLabelProp | Giá trị prop nào của option sẽ được render làm nội dung của select. | string | `children` | × |\n| options | Các lựa chọn của select. Hiệu năng tốt hơn so với khai báo bằng jsx | { label, value }\\[] | - | × |\n| optionRender | Tuỳ chỉnh cách render các lựa chọn trong dropdown | (option: FlattenOptionData&lt;BaseOptionType> , info: { index: number }) => React.ReactNode | - | × |\n| placeholder | Placeholder của select | ReactNode | - | × |\n| placement | Vị trí mà hộp chọn bật lên | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | Prefix tuỳ chỉnh | ReactNode | - | × |\n| removeIcon | Icon xoá tuỳ chỉnh | ReactNode | `<CloseOutlined />` | ✓ |\n| showSearch | Select có thể tìm kiếm hay không | boolean \\| [Object](#showsearch) | single: false, multiple: true | ✓ |\n| size | Kích thước của ô nhập Select | `large` \\| `medium` \\| `small` | `medium` | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component Select. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | Icon suffix tuỳ chỉnh. Icon tuỳ chỉnh sẽ không phản hồi thao tác bấm để mở, vì icon được thay thế có thể được thiết kế cho các tương tác khác. Bạn có thể dùng style `pointer-events: none` để bỏ qua | ReactNode | `<DownOutlined />` | ✓ |\n| tagRender | Tuỳ chỉnh cách render tag, chỉ áp dụng khi `mode` là `multiple` hoặc `tags` | (props) => ReactNode | - | × |\n| labelRender | Tuỳ chỉnh cách render label đã chọn (định nghĩa LabelInValueType xem LabelInValueType) | (props: LabelInValueType) => ReactNode | - | × |\n| tokenSeparators | Dấu phân cách dùng để tách token, chỉ áp dụng khi `mode=\"tags\"` hoặc `mode=\"multiple\"` | string[] \\| ((input: string) => string[]) | - | × |\n| value | Lựa chọn đang được chọn (coi như một mảng bất biến) | string \\| string\\[] \\| <br />number \\| number\\[] \\| <br />LabeledValue \\| LabeledValue\\[] | - | × |\n| variant | Biến thể của selector | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| virtual | Tắt virtual scroll khi đặt là false | boolean | true | × |\n| onActive | Được gọi khi có tương tác bàn phím hoặc chuột | function(value: string \\| number \\| LabeledValue) | - | × |\n| onBlur | Được gọi khi blur | function | - | × |\n| onChange | Được gọi khi chọn một lựa chọn hoặc giá trị nhập thay đổi | function(value, option:Option \\| Array&lt;Option>) | - | × |\n| onClear | Được gọi khi xoá | function | - | × |\n| onDeselect | Được gọi khi bỏ chọn một lựa chọn, tham số là value của lựa chọn đã chọn. Chỉ được gọi với `multiple` hoặc `tags`, chỉ có hiệu lực ở chế độ multiple hoặc tags | function(value: string \\| number \\| LabeledValue) | - | × |\n| onOpenChange | Được gọi khi dropdown mở | (open: boolean) => void | - | × |\n| onFocus | Được gọi khi focus | (event: FocusEvent) => void | - | × |\n| onInputKeyDown | Được gọi khi nhấn phím | (event: KeyboardEvent) => void | - | × |\n| onPopupScroll | Được gọi khi dropdown cuộn | (event: UIEvent) => void | - | × |\n| onSelect | Được gọi khi một lựa chọn được chọn, các tham số là value (hoặc key) của lựa chọn và instance của lựa chọn | function(value: string \\| number \\| LabeledValue, option: Option) | - | × |\n\n> Lưu ý, nếu bạn thấy menu thả xuống cuộn theo trang, hoặc cần kích hoạt Select trong các lớp popup khác, hãy thử dùng `getPopupContainer={triggerNode => triggerNode.parentElement}` để cố định node render popup thả xuống vào phần tử cha của trigger.\n\n### showSearch\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| autoClearSearchValue | Có xoá nội dung tìm kiếm hiện tại khi chọn một mục hay không. Chỉ áp dụng khi `mode` là `multiple` hoặc `tags` | boolean | true |\n| filterOption | Nếu true, lọc các lựa chọn theo ô nhập; nếu là function, lọc các lựa chọn theo function đó. Function nhận hai tham số, `inputValue` và `option`, nếu function trả về `true`, lựa chọn sẽ được đưa vào tập kết quả lọc; ngược lại sẽ bị loại | boolean \\| function(inputValue, option) | true |\n| filterSort | Hàm sắp xếp các lựa chọn khi tìm kiếm, xem compareFunction của [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) | (optionA: Option, optionB: Option, info: { searchValue: string }) => number | - |\n| optionFilterProp | Giá trị prop nào của option sẽ được dùng để lọc nếu filterOption là true. <br/> Nếu đã đặt `options`, nên đặt là `label`. <br/> Khi truyền string[], nhiều trường sẽ được tìm kiếm theo kiểu khớp OR. | string \\| string[] | `value` |\n| searchValue | Văn bản \"tìm kiếm\" hiện tại trong ô nhập | string | - |\n| onSearch | Hàm callback được kích hoạt khi ô nhập thay đổi | function(value: string) | - |\n| searchIcon | Tuỳ chỉnh icon tìm kiếm | ReactNode | `<SearchOutlined />` |\n\n### Phương thức của Select\n\n| Tên | Mô tả |\n| ------- | ------------ |\n| blur() | Bỏ focus |\n| focus() | Đặt focus |\n\n### Props của Option\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --------- | ------------------------------------ | ---------------- | ------- |\n| className | Class bổ sung cho option | string | - |\n| disabled | Vô hiệu hoá option này | boolean | false |\n| title | Thuộc tính `title` của Select Option | string | - |\n| value | Mặc định dùng thuộc tính này để lọc | string \\| number | - |\n\n### Props của OptGroup\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --------- | ---------------------------------- | --------------- | ------- |\n| key | Key của nhóm | string | - |\n| label | Label của nhóm | React.ReactNode | - |\n| className | Class bổ sung cho option | string | - |\n| title | Thuộc tính `title` của Select Option | string | - |\n\n## Semantic DOM" : "## API\n\n### Select props\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Customize clear icon | boolean \\| { clearIcon?: ReactNode } | false | ✓ |\n| classNames | Customize class for each semantic structure inside the Select component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultActiveFirstOption | Whether active first option by default | boolean | true | × |\n| defaultOpen | Initial open state of dropdown | boolean | - | × |\n| defaultValue | Initial selected option | string \\| string\\[] \\| <br />number \\| number\\[] \\| <br />LabeledValue \\| LabeledValue\\[] | - | × |\n| disabled | Whether disabled select | boolean | false | × |\n| popupMatchSelectWidth | Determine whether the popup menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \\| number | true | × |\n| popupRender | Customize dropdown content | (originNode: ReactElement) => ReactNode | - | × |\n| fieldNames | Customize node label, value, options, groupLabel field name | object | { label: `label`, value: `value`, options: `options`, groupLabel: `label` } | × |\n| getPopupContainer | Parent Node which the selector should be rendered to. Default to `body`. When position issues happen, try to modify it into scrollable content and position it relative. | function(triggerNode) | () => document.body | × |\n| labelInValue | Whether to embed label in value, turn the format of value from `string` to { value: string, label: ReactNode } | boolean | false | × |\n| listHeight | Config popup height | number | 256 | × |\n| loading | Indicate loading state | boolean | false | × |\n| loadingIcon | Customize the loading icon | ReactNode | `<LoadingOutlined spin />` | ✓ |\n| maxCount | The max number of items can be selected, only applies when `mode` is `multiple` or `tags` | number | - | × |\n| maxTagCount | Max tag count to show. `responsive` will cost render performance | number \\| `responsive` | - | × |\n| maxTagPlaceholder | Placeholder for not showing tags | ReactNode \\| function(omittedValues) | - | × |\n| maxTagTextLength | Max tag text length to show | number | - | × |\n| menuItemSelectedIcon | The custom menuItemSelected icon with multiple options | ReactNode | `<CheckOutlined />` | ✓ |\n| mode | Set mode of Select | `multiple` \\| `tags` | - | × |\n| notFoundContent | Specify content to show when no result matches | ReactNode | `No data` | × |\n| open | Controlled open state of dropdown | boolean | - | × |\n| optionLabelProp | Which prop value of option will render as content of select. | string | `children` | × |\n| options | Select options. Will get better perf than jsx definition | { label, value }\\[] | - | × |\n| optionRender | Customize the rendering dropdown options | (option: FlattenOptionData&lt;BaseOptionType> , info: { index: number }) => React.ReactNode | - | × |\n| placeholder | Placeholder of select | ReactNode | - | × |\n| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | The custom prefix | ReactNode | - | × |\n| removeIcon | The custom remove icon | ReactNode | `<CloseOutlined />` | ✓ |\n| showSearch | Whether select is searchable | boolean \\| [Object](#showsearch) | single: false, multiple: true | ✓ |\n| size | Size of Select input | `large` \\| `medium` \\| `small` | `medium` | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| styles | Customize inline style for each semantic structure inside the Select component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | The custom suffix icon. Custom icons will not respond to clicks to open, because the replaced icon may be designed for other interactions. You can use `pointer-events: none` style to bypass | ReactNode | `<DownOutlined />` | ✓ |\n| tagRender | Customize tag render, only applies when `mode` is set to `multiple` or `tags` | (props) => ReactNode | - | × |\n| labelRender | Customize selected label render (LabelInValueType definition see LabelInValueType) | (props: LabelInValueType) => ReactNode | - | × |\n| tokenSeparators | Separator used to tokenize, only applies when `mode=\"tags\"` or `mode=\"multiple\"` | string[] \\| ((input: string) => string[]) | - | × |\n| value | Current selected option (considered as a immutable array) | string \\| string\\[] \\| <br />number \\| number\\[] \\| <br />LabeledValue \\| LabeledValue\\[] | - | × |\n| variant | Variants of selector | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| virtual | Disable virtual scroll when set to false | boolean | true | × |\n| onActive | Called when keyboard or mouse interaction occurs | function(value: string \\| number \\| LabeledValue) | - | × |\n| onBlur | Called when blur | function | - | × |\n| onChange | Called when select an option or input value change | function(value, option:Option \\| Array&lt;Option>) | - | × |\n| onClear | Called when clear | function | - | × |\n| onDeselect | Called when an option is deselected, param is the selected option's value. Only called for `multiple` or `tags`, effective in multiple or tags mode only | function(value: string \\| number \\| LabeledValue) | - | × |\n| onOpenChange | Called when dropdown open | (open: boolean) => void | - | × |\n| onFocus | Called when focus | (event: FocusEvent) => void | - | × |\n| onInputKeyDown | Called when key pressed | (event: KeyboardEvent) => void | - | × |\n| onPopupScroll | Called when dropdown scrolls | (event: UIEvent) => void | - | × |\n| onSelect | Called when an option is selected, the params are option's value (or key) and option instance | function(value: string \\| number \\| LabeledValue, option: Option) | - | × |\n\n> Note, if you find that the drop-down menu scrolls with the page, or you need to trigger Select in other popup layers, please try to use `getPopupContainer={triggerNode => triggerNode.parentElement}` to fix the drop-down popup rendering node in the parent element of the trigger .\n\n### showSearch\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| autoClearSearchValue | Whether the current search will be cleared on selecting an item. Only applies when `mode` is set to `multiple` or `tags` | boolean | true |\n| filterOption | If true, filter options by input, if function, filter options against it. The function will receive two arguments, `inputValue` and `option`, if the function returns `true`, the option will be included in the filtered set; Otherwise, it will be excluded | boolean \\| function(inputValue, option) | true |\n| filterSort | Sort function for search options sorting, see [Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)'s compareFunction | (optionA: Option, optionB: Option, info: { searchValue: string }) => number | - |\n| optionFilterProp | Which prop value of option will be used for filter if filterOption is true. <br/> If `options` is set, it should be set to `label`. <br/> When a string[] is provided, multiple fields are searched using OR matching. | string \\| string[] | `value` |\n| searchValue | The current input \"search\" text | string | - |\n| onSearch | Callback function that is fired when input changed | function(value: string) | - |\n| searchIcon | Customize the search icon | ReactNode | `<SearchOutlined />` |\n\n### Select Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n### Option props\n\n| Property | Description | Type | Default |\n| --------- | ------------------------------------ | ---------------- | ------- |\n| className | The additional class to option | string | - |\n| disabled | Disable this option | boolean | false |\n| title | `title` attribute of Select Option | string | - |\n| value | Default to filter with this property | string \\| number | - |\n\n### OptGroup props\n\n| Property | Description | Type | Default |\n| --------- | ---------------------------------- | --------------- | ------- |\n| key | Group key | string | - |\n| label | Group label | React.ReactNode | - |\n| className | The additional class to option | string | - |\n| title | `title` attribute of Select Option | string | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo27 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Select" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Tại sao đôi khi tìm kiếm hiện 2 lựa chọn giống nhau ở chế độ `tags`?\n\nNguyên nhân là do lựa chọn có `label` và `value` khác nhau. Bạn có thể dùng `optionFilterProp=\"label\"` để đổi logic lọc.\n\n### Khi tôi bấm vào các phần tử trong popupRender, dropdown của select không đóng?\n\nBạn có thể điều khiển bằng prop `open`.\n\n### Tôi không muốn dropdown đóng khi bấm vào bên trong `popupRender`?\n\nSelect sẽ đóng khi mất focus. Bạn có thể chặn sự kiện để xử lý việc này:\n\n" : "## FAQ\n\n### Why sometimes search will show 2 same option when in `tags` mode?\n\nIt's caused by option with different `label` and `value`. You can use `optionFilterProp=\"label\"` to change filter logic instead.\n\n### When I click elements in popupRender, the select dropdown will not be closed?\n\nYou can control it by `open` prop.\n\n### I don't want dropdown close when click inside `popupRender`?\n\nSelect will close when it lose focus. You can prevent event to handle this:\n\n", "```tsx\n<Select\n  popupRender={() => (\n    <div\n      onMouseDown={(e) => {\n        e.preventDefault();\n        e.stopPropagation();\n      }}\n    >\n      Some Content\n    </div>\n  )}\n/>\n```", vi ? "\n\n### Tại sao đôi khi tuỳ chỉnh Option làm hỏng việc cuộn?\n\nVirtual scroll nội bộ đặt chiều cao mục là `24px`. Bạn cần chỉnh `listItemHeight` khi chiều cao option nhỏ hơn và dùng `listHeight` để cấu hình chiều cao của container danh sách:\n\n" : "\n\n### Why sometimes customize Option cause scroll break?\n\nVirtual scroll internal set item height as `24px`. You need to adjust `listItemHeight` when your option height is less and `listHeight` config list container height:\n\n", "```tsx\n<Select listItemHeight={10} listHeight={250} />\n```", vi ? "\n\nLưu ý: `listItemHeight` và `listHeight` là các props nội bộ. Chỉ sửa khi thực sự cần thiết.\n\n### Tại sao báo cáo kiểm thử a11y báo thiếu các props `aria-`?\n\nSelect chỉ tạo node hỗ trợ a11y khi đang thao tác. Hãy mở Select rồi thử lại. Với cảnh báo thiếu `aria-label` & `aria-labelledby`, hãy thêm prop tương ứng vào Select theo nhu cầu của bạn.\n\nMặc định virtual scrolling sẽ tạo một phần tử giả để mô phỏng liên kết khả dụng. Nếu trình đọc màn hình cần truy cập đầy đủ toàn bộ danh sách, bạn có thể đặt `virtual={false}` để tắt virtual scrolling và tuỳ chọn khả dụng sẽ được gắn vào phần tử thực.\n\n### Tại sao bấm đóng trên tag của `tagRender` tuỳ chỉnh lại mở dropdown?\n\nNếu không muốn menu thả xuống tự động xuất hiện sau khi bấm vào một phần tử (như icon đóng), bạn có thể chặn sự kiện `MouseDown` lan truyền trên phần tử đó.\n\n" : "\n\nNote: `listItemHeight` and `listHeight` are internal props. Please only modify when necessary.\n\n### Why a11y test report missing `aria-` props?\n\nSelect only create a11y auxiliary node when operating on. Please open Select and retry. For `aria-label` & `aria-labelledby` miss warning, please add related prop to Select with your own requirement.\n\nDefault virtual scrolling will create a mock element to simulate an accessible binding. If a screen reader needs to fully access the entire list, you can set `virtual={false}` to disable virtual scrolling and the accessibility option will be bound to the actual element.\n\n### Why does clicking close on a custom `tagRender` tag open the dropdown?\n\nIf you don't want a drop-down menu to appear automatically after clicking on an element (such as a close icon), you can prevent the `MouseDown` event from propagating on it.\n\n", "```tsx\n<Select\n  tagRender={(props) => {\n    const { closable, label, onClose } = props;\n    return (\n      <span className=\"border\">\n        {label}\n        {closable ? (\n          <span\n            onMouseDown={(e) => e.stopPropagation()}\n            onClick={onClose}\n            className=\"cursor-pointer\"\n          >\n            ❎\n          </span>\n        ) : null}\n      </span>\n    );\n  }}\n/>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Select",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Menu thả xuống để hiển thị các lựa chọn." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"placeholder":"Select a city","style":{"width":200},"options":[{"value":"hanoi","label":"Hanoi"},{"value":"hcm","label":"Ho Chi Minh City"},{"value":"danang","label":"Da Nang"}],"aria-label":"Select a city", onChange: fn()},
  argTypes: {"allowClear":{"description":"Customize clear icon","table":{"type":{"summary":"boolean | { clearIcon?: ReactNode }"},"defaultValue":{"summary":"false"}},"control":{"type":"object"}},"classNames":{"description":"Customize class for each semantic structure inside the Select component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultActiveFirstOption":{"description":"Whether active first option by default","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"defaultOpen":{"description":"Initial open state of dropdown","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"defaultValue":{"description":"Initial selected option","table":{"type":{"summary":"string | string[] | / number | number[] | / LabeledValue | LabeledValue[]"}},"control":{"type":"object"}},"disabled":{"description":"Whether disabled select","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"popupMatchSelectWidth":{"description":"Determine whether the popup menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll","table":{"type":{"summary":"boolean | number"},"defaultValue":{"summary":"true"}},"control":false},"popupRender":{"description":"Customize dropdown content","table":{"type":{"summary":"(originNode: ReactElement) => ReactNode"}},"control":false},"fieldNames":{"description":"Customize node label, value, options, groupLabel field name","table":{"type":{"summary":"object"},"defaultValue":{"summary":"{ label: label, value: value, options: options, groupLabel: label }"}},"control":{"type":"object"}},"getPopupContainer":{"description":"Parent Node which the selector should be rendered to. Default to `body`. When position issues happen, try to modify it into scrollable content and position it relative.","table":{"type":{"summary":"function(triggerNode)"},"defaultValue":{"summary":"() => document.body"}},"control":false},"labelInValue":{"description":"Whether to embed label in value, turn the format of value from `string` to { value: string, label: ReactNode }","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"listHeight":{"description":"Config popup height","table":{"type":{"summary":"number"},"defaultValue":{"summary":"256"}},"control":{"type":"number"}},"loading":{"description":"Indicate loading state","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"loadingIcon":{"description":"Customize the loading icon","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<LoadingOutlined spin />"}},"control":{"type":"text"}},"maxCount":{"description":"The max number of items can be selected, only applies when `mode` is `multiple` or `tags`","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"maxTagCount":{"description":"Max tag count to show. `responsive` will cost render performance","table":{"type":{"summary":"number | responsive"}},"control":false},"maxTagPlaceholder":{"description":"Placeholder for not showing tags","table":{"type":{"summary":"ReactNode | function(omittedValues)"}},"control":false},"maxTagTextLength":{"description":"Max tag text length to show","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"menuItemSelectedIcon":{"description":"The custom menuItemSelected icon with multiple options","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<CheckOutlined />"}},"control":{"type":"text"}},"mode":{"description":"Set mode of Select","table":{"type":{"summary":"multiple | tags"}},"control":{"type":"select"},"options":["multiple","tags"]},"notFoundContent":{"description":"Specify content to show when no result matches","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"No data"}},"control":{"type":"text"}},"open":{"description":"Controlled open state of dropdown","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"optionLabelProp":{"description":"Which prop value of option will render as content of select.","table":{"type":{"summary":"string"},"defaultValue":{"summary":"children"}},"control":{"type":"text"}},"options":{"description":"Select options. Will get better perf than jsx definition","table":{"type":{"summary":"{ label, value }[]"}},"control":{"type":"object"}},"optionRender":{"description":"Customize the rendering dropdown options","table":{"type":{"summary":"(option: FlattenOptionData<BaseOptionType> , info: { index: number }) => React.ReactNode"}},"control":false},"placeholder":{"description":"Placeholder of select","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"placement":{"description":"The position where the selection box pops up","table":{"type":{"summary":"bottomLeft bottomRight topLeft topRight"},"defaultValue":{"summary":"bottomLeft"}},"control":{"type":"select"},"options":["bottomLeft","bottomRight","topLeft","topRight"]},"prefix":{"description":"The custom prefix","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"removeIcon":{"description":"The custom remove icon","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<CloseOutlined />"}},"control":{"type":"text"}},"showSearch":{"description":"Whether select is searchable","table":{"type":{"summary":"boolean | Object"},"defaultValue":{"summary":"single: false, multiple: true"}},"control":false},"size":{"description":"Size of Select input","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"status":{"description":"Set validation status","table":{"type":{"summary":"'error' | 'warning'"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the Select component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"suffixIcon":{"description":"The custom suffix icon. Custom icons will not respond to clicks to open, because the replaced icon may be designed for other interactions. You can use `pointer-events: none` style to bypass","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<DownOutlined />"}},"control":{"type":"text"}},"tagRender":{"description":"Customize tag render, only applies when `mode` is set to `multiple` or `tags`","table":{"type":{"summary":"(props) => ReactNode"}},"control":false},"labelRender":{"description":"Customize selected label render (LabelInValueType definition see LabelInValueType)","table":{"type":{"summary":"(props: LabelInValueType) => ReactNode"}},"control":false},"tokenSeparators":{"description":"Separator used to tokenize, only applies when `mode=\"tags\"` or `mode=\"multiple\"`","table":{"type":{"summary":"string[] | ((input: string) => string[])"}},"control":false},"value":{"description":"Current selected option (considered as a immutable array)","table":{"type":{"summary":"string | string[] | / number | number[] | / LabeledValue | LabeledValue[]"}},"control":{"type":"object"}},"variant":{"description":"Variants of selector","table":{"type":{"summary":"outlined | borderless | filled | underlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless","filled","underlined"]},"virtual":{"description":"Disable virtual scroll when set to false","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"onActive":{"description":"Called when keyboard or mouse interaction occurs","table":{"type":{"summary":"function(value: string | number | LabeledValue)"}},"action":"onActive"},"onBlur":{"description":"Called when blur","table":{"type":{"summary":"function"}},"action":"onBlur"},"onChange":{"description":"Called when select an option or input value change","table":{"type":{"summary":"function(value, option:Option | Array<Option>)"}},"action":"onChange"},"onClear":{"description":"Called when clear","table":{"type":{"summary":"function"}},"action":"onClear"},"onDeselect":{"description":"Called when an option is deselected, param is the selected option's value. Only called for `multiple` or `tags`, effective in multiple or tags mode only","table":{"type":{"summary":"function(value: string | number | LabeledValue)"}},"action":"onDeselect"},"onOpenChange":{"description":"Called when dropdown open","table":{"type":{"summary":"(open: boolean) => void"}},"action":"onOpenChange"},"onFocus":{"description":"Called when focus","table":{"type":{"summary":"(event: FocusEvent) => void"}},"action":"onFocus"},"onInputKeyDown":{"description":"Called when key pressed","table":{"type":{"summary":"(event: KeyboardEvent) => void"}},"action":"onInputKeyDown"},"onPopupScroll":{"description":"Called when dropdown scrolls","table":{"type":{"summary":"(event: UIEvent) => void"}},"action":"onPopupScroll"},"onSelect":{"description":"Called when an option is selected, the params are option's value (or key) and option instance","table":{"type":{"summary":"function(value: string | number | LabeledValue, option: Option)"}},"action":"onSelect"}},
  render: (args) => <Select {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Select, 'Select']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    await step('Open the list and pick a city', async () => {
      await userEvent.click(canvasElement.querySelector('.fabi-select'))
      const option = await screen.findByText('Hanoi', { selector: '.fabi-select-item-option-content' })
      await userEvent.click(option)
      await waitFor(() => expect(args.onChange).toHaveBeenCalled())
      await expect(canvasElement.querySelector('.fabi-select')).toHaveTextContent('Hanoi')
    })
  },
}

/** Basic Usage */
export const BasicUsage: Story = {
  name: "Basic Usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Select with search field */
export const SelectWithSearchField: Story = {
  name: "Select with search field",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Tìm kiếm các lựa chọn khi đang mở rộng." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Custom Search */
export const CustomSearch: Story = {
  name: "Custom Search",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh tìm kiếm bằng `filterOption`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Multi field search */
export const MultiFieldSearch: Story = {
  name: "Multi field search",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Dùng `optionFilterProp` để tìm kiếm trên nhiều trường." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** multiple selection */
export const MultipleSelection: Story = {
  name: "multiple selection",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Chọn nhiều, chọn từ các mục có sẵn." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Sizes */
export const Sizes: Story = {
  name: "Sizes",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Chiều cao của ô nhập trong select mặc định là 32px. Nếu size là large, chiều cao sẽ là 40px, và nếu là small thì là 24px." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom dropdown options */
export const CustomDropdownOptions: Story = {
  name: "Custom dropdown options",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng `optionRender` để tuỳ chỉnh cách render các lựa chọn trong dropdown" },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Search with sort */
export const SearchWithSort: Story = {
  name: "Search with sort",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Tìm kiếm các lựa chọn có sắp xếp." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Tags */
export const Tags: Story = {
  name: "Tags",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Cho phép người dùng chọn tag từ danh sách hoặc nhập tag tuỳ chỉnh." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Option Group */
export const OptionGroup: Story = {
  name: "Option Group",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Dùng `OptGroup` để nhóm các lựa chọn." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** coordinate */
export const Coordinate: Story = {
  name: "coordinate",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Phối hợp lựa chọn tỉnh và thành phố là một trường hợp thường gặp và minh hoạ cách phối hợp các lựa chọn. Trong trường hợp này, rất khuyên dùng component Cascader." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Get value of selected item */
export const GetValueOfSelectedItem: Story = {
  name: "Get value of selected item",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Theo hành vi mặc định, hàm callback `onChange` chỉ lấy được `value` của mục đã chọn. Có thể dùng prop `labelInValue` để lấy thuộc tính `label` của mục đã chọn.\n\n`label` của mục đã chọn sẽ được đóng gói thành một object để truyền vào hàm callback `onChange`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Automatic tokenization */
export const AutomaticTokenization: Story = {
  name: "Automatic tokenization",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Thử sao chép `Lucy,Jack` và dán vào ô nhập. Chỉ khả dụng ở chế độ tags và multiple." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Custom tokenization */
export const CustomTokenization: Story = {
  name: "Custom tokenization",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh logic tách token để tách nội dung nhập theo quy tắc của riêng bạn." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Search and Select Users */
export const SearchAndSelectUsers: Story = {
  name: "Search and Select Users",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ Select chọn nhiều hoàn chỉnh với tìm kiếm từ xa, debounce khi fetch, xử lý thứ tự callback ajax và trạng thái đang tải." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Prefix and Suffix */
export const PrefixAndSuffix: Story = {
  name: "Prefix and Suffix",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh `prefix` và `suffixIcon`." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** Custom dropdown */
export const CustomDropdown: Story = {
  name: "Custom dropdown",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh menu thả xuống qua `popupRender`. Nếu muốn đóng dropdown sau khi bấm vào nội dung tuỳ chỉnh, bạn cần điều khiển prop `open`." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}

/** Hide Already Selected */
export const HideAlreadySelected: Story = {
  name: "Hide Already Selected",
  render: () => <Demo17 />,
  parameters: {
    docs: {
      description: { story: "Ẩn các lựa chọn đã chọn trong dropdown." },
      source: { code: Demo17Source, language: 'tsx' },
    },
  },
}

/** Variants */
export const Variants: Story = {
  name: "Variants",
  render: () => <Demo18 />,
  parameters: {
    docs: {
      description: { story: "Các biến thể của Select, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo18Source, language: 'tsx' },
    },
  },
}

/** Custom Tag Render */
export const CustomTagRender: Story = {
  name: "Custom Tag Render",
  render: () => <Demo19 />,
  parameters: {
    docs: {
      description: { story: "Cho phép tuỳ chỉnh cách render tag." },
      source: { code: Demo19Source, language: 'tsx' },
    },
  },
}

/** Custom Selected Label Render */
export const CustomSelectedLabelRender: Story = {
  name: "Custom Selected Label Render",
  render: () => <Demo20 />,
  parameters: {
    docs: {
      description: { story: "Cho phép tuỳ chỉnh cách render label đang được chọn, dùng để điền lại giá trị khi lựa chọn tương ứng bị thiếu và không muốn render trực tiếp giá trị." },
      source: { code: Demo20Source, language: 'tsx' },
    },
  },
}

/** Responsive maxTagCount */
export const ResponsiveMaxTagCount: Story = {
  name: "Responsive maxTagCount",
  render: () => <Demo21 />,
  parameters: {
    docs: {
      description: { story: "Tự động thu gọn thành tag theo kiểu responsive. Không khuyên dùng trong form lớn vì việc tính toán responsive tốn hiệu năng." },
      source: { code: Demo21Source, language: 'tsx' },
    },
  },
}

/** Big Data */
export const BigData: Story = {
  name: "Big Data",
  render: () => <Demo22 />,
  parameters: {
    docs: {
      description: { story: "Select dùng virtual scroll để có hiệu năng tốt hơn, tắt bằng cách đặt `virtual={false}`." },
      source: { code: Demo22Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo23 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho Select bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo23Source, language: 'tsx' },
    },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo24 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể chỉ định thủ công vị trí của popup qua `placement`." },
      source: { code: Demo24Source, language: 'tsx' },
    },
  },
}

/** Max Count */
export const MaxCount: Story = {
  name: "Max Count",
  render: () => <Demo25 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt prop `maxCount` để giới hạn số mục tối đa được chọn. Khi vượt giới hạn, các lựa chọn sẽ bị vô hiệu hoá." },
      source: { code: Demo25Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo26 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Select bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo26Source, language: 'tsx' },
    },
  },
}
