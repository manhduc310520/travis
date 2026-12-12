// Docs page and examples: form. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/control-hooks"
import Demo1Source from "./demo/control-hooks.tsx?raw"
import Demo2 from "./demo/layout"
import Demo2Source from "./demo/layout.tsx?raw"
import Demo3 from "./demo/layout-multiple"
import Demo3Source from "./demo/layout-multiple.tsx?raw"
import Demo4 from "./demo/disabled"
import Demo4Source from "./demo/disabled.tsx?raw"
import Demo5 from "./demo/variant"
import Demo5Source from "./demo/variant.tsx?raw"
import Demo6 from "./demo/required-mark"
import Demo6Source from "./demo/required-mark.tsx?raw"
import Demo7 from "./demo/size"
import Demo7Source from "./demo/size.tsx?raw"
import Demo8 from "./demo/layout-can-wrap"
import Demo8Source from "./demo/layout-can-wrap.tsx?raw"
import Demo9 from "./demo/warning-only"
import Demo9Source from "./demo/warning-only.tsx?raw"
import Demo10 from "./demo/useWatch"
import Demo10Source from "./demo/useWatch.tsx?raw"
import Demo11 from "./demo/validate-trigger"
import Demo11Source from "./demo/validate-trigger.tsx?raw"
import Demo12 from "./demo/validate-only"
import Demo12Source from "./demo/validate-only.tsx?raw"
import Demo13 from "./demo/form-item-path"
import Demo13Source from "./demo/form-item-path.tsx?raw"
import Demo14 from "./demo/dynamic-form-item"
import Demo14Source from "./demo/dynamic-form-item.tsx?raw"
import Demo15 from "./demo/dynamic-form-items"
import Demo15Source from "./demo/dynamic-form-items.tsx?raw"
import Demo16 from "./demo/dynamic-form-items-drag-sorting"
import Demo16Source from "./demo/dynamic-form-items-drag-sorting.tsx?raw"
import Demo17 from "./demo/dynamic-form-items-complex"
import Demo17Source from "./demo/dynamic-form-items-complex.tsx?raw"
import Demo18 from "./demo/nest-messages"
import Demo18Source from "./demo/nest-messages.tsx?raw"
import Demo19 from "./demo/complex-form-control"
import Demo19Source from "./demo/complex-form-control.tsx?raw"
import Demo20 from "./demo/customized-form-controls"
import Demo20Source from "./demo/customized-form-controls.tsx?raw"
import Demo21 from "./demo/global-state"
import Demo21Source from "./demo/global-state.tsx?raw"
import Demo22 from "./demo/form-context"
import Demo22Source from "./demo/form-context.tsx?raw"
import Demo23 from "./demo/inline-login"
import Demo23Source from "./demo/inline-login.tsx?raw"
import Demo24 from "./demo/login"
import Demo24Source from "./demo/login.tsx?raw"
import Demo25 from "./demo/register"
import Demo25Source from "./demo/register.tsx?raw"
import Demo26 from "./demo/advanced-search"
import Demo26Source from "./demo/advanced-search.tsx?raw"
import Demo27 from "./demo/form-in-modal"
import Demo27Source from "./demo/form-in-modal.tsx?raw"
import Demo28 from "./demo/time-related-controls"
import Demo28Source from "./demo/time-related-controls.tsx?raw"
import Demo29 from "./demo/without-form-create"
import Demo29Source from "./demo/without-form-create.tsx?raw"
import Demo30 from "./demo/validate-static"
import Demo30Source from "./demo/validate-static.tsx?raw"
import Demo31 from "./demo/dynamic-rule"
import Demo31Source from "./demo/dynamic-rule.tsx?raw"
import Demo32 from "./demo/form-dependencies"
import Demo32Source from "./demo/form-dependencies.tsx?raw"
import Demo33 from "./demo/getValueProps-normalize"
import Demo33Source from "./demo/getValueProps-normalize.tsx?raw"
import Demo34 from "./demo/validate-scroll-to-field"
import Demo34Source from "./demo/validate-scroll-to-field.tsx?raw"
import Demo35 from "./demo/validate-other"
import Demo35Source from "./demo/validate-other.tsx?raw"
import Demo36 from "./demo/style-class"
import Demo36Source from "./demo/style-class.tsx?raw"
import Demo37 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Component form hiệu năng cao với quản lý miền dữ liệu. Bao gồm nhập dữ liệu, xác thực và các style tương ứng." : "High-performance form component with data domain management. Includes data entry, validation, and corresponding styles."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần tạo một instance hoặc thu thập thông tin.\n- Khi cần xác thực các field theo những quy tắc nhất định.\n\n## Ví dụ" : "## When to use\n\n- When you need to create an instance or collect information.\n- When you need to validate fields in certain rules.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="form-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Điều khiển dữ liệu Form cơ bản. Bao gồm bố cục, giá trị ban đầu, xác thực và submit." : "Basic Form data control. Includes layout, initial values, validation and submit."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-control-hooks" title="Form methods" of={FormMethods} code={Demo1Source}>
        <DocMarkdown>{vi ? "Gọi các phương thức của form bằng `Form.useForm`.\n\n> Lưu ý `useForm` là một [React Hooks](https://react.dev/reference/react/hooks) chỉ hoạt động trong function component. Bạn cũng có thể dùng `ref` để lấy form instance trong class component:" : "Call form method with `Form.useForm`.\n\n> Note that `useForm` is a [React Hooks](https://react.dev/reference/react/hooks) that only works in functional component. You can also use `ref` to get the form instance in class component:"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-layout" title="Form Layout" of={FormLayout} code={Demo2Source}>
        <DocMarkdown>{vi ? "Form có ba kiểu bố cục: `horizontal`, `vertical`, `inline`." : "There are three layout for form: `horizontal`, `vertical`, `inline`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-layout-multiple" title="Form mix layout" of={FormMixLayout} code={Demo3Source}>
        <DocMarkdown>{vi ? "Định nghĩa `layout` riêng trên `Form.Item` để có nhiều bố cục trong cùng một form." : "Defining a separate `layout` on `Form.Item` can achieve multiple layouts for a single form."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-disabled" title="Form disabled" of={FormDisabled} code={Demo4Source}>
        <DocMarkdown>{vi ? "Đặt component về trạng thái vô hiệu hoá, chỉ áp dụng cho các component của thư viện." : "Set component to disabled, only works for the library's components."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-variant" title="Form variants" of={FormVariants} code={Demo5Source}>
        <DocMarkdown>{vi ? "Thay đổi variant của tất cả component trong form, các lựa chọn gồm: `outlined` `filled` `borderless` và `underlined`." : "Change the variant of all components in the form, options include: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-required-mark" title="Required style" of={RequiredStyle} code={Demo6Source}>
        <DocMarkdown>{vi ? "Chuyển đổi style bắt buộc hoặc tuỳ chọn bằng `requiredMark`." : "Switch required or optional style with `requiredMark`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-size" title="Form size" of={FormSize} code={Demo7Source}>
        <DocMarkdown>{vi ? "Đặt kích thước component, chỉ áp dụng cho các component của thư viện." : "Set component size, only works for the library's components."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-layout-can-wrap" title="label can wrap" of={LabelCanWrap} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bật `labelWrap` để label tự xuống dòng khi văn bản dài." : "Turn on `labelWrap` to wrap label if text is long."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-warning-only" title="No block rule" of={NoBlockRule} code={Demo9Source}>
        <DocMarkdown>{vi ? "`rule` có `warningOnly` sẽ không chặn việc submit form." : "`rule` with `warningOnly` will not block form submit."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-usewatch" title="Watch Hooks" of={WatchHooks} code={Demo10Source}>
        <DocMarkdown>{vi ? "`useWatch` giúp theo dõi thay đổi của field và chỉ render lại khi giá trị thay đổi. [Tham chiếu API](#formusewatch)." : "`useWatch` helps watch the field change and only re-render for the value change. [API Ref](#formusewatch)."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-validate-trigger" title="Validate Trigger" of={ValidateTrigger} code={Demo11Source}>
        <DocMarkdown>{vi ? "Với kịch bản xác thực bất đồng bộ, tần suất xác thực cao sẽ gây áp lực lên backend. Bạn có thể thay đổi thời điểm xác thực qua `validateTrigger`, thay đổi tần suất xác thực qua `validateDebounce`, hoặc đặt cơ chế ngắt sớm (short circuit) khi xác thực qua `validateFirst`." : "For the async validation scenario, high frequency of verification will cause backend pressure. You can change the verification timing through `validateTrigger`, or change the verification frequency through `validateDebounce`, or set the verification short circuit through `validateFirst`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-validate-only" title="Validate Only" of={ValidateOnly} code={Demo12Source}>
        <DocMarkdown>{vi ? "Điều chỉnh động trạng thái `disabled` của nút submit bằng `validateOnly` của `validateFields`." : "Dynamic adjust submit button's `disabled` status by `validateOnly` of `validateFields`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-form-item-path" title="Path Prefix" of={PathPrefix} code={Demo13Source}>
        <DocMarkdown>{vi ? "Trong một số tình huống, bạn có thể muốn đặt tiền tố nhất quán cho một số field. Có thể đạt hiệu quả này bằng HOC." : "In some scenarios, you may want to set a prefix for some fields consistently. You can achieve this effect with HOC."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-dynamic-form-item" title="Dynamic Form Item" of={DynamicFormItem} code={Demo14Source}>
        <DocMarkdown>{vi ? "Thêm hoặc xoá các mục form một cách động. Hàm `add` hỗ trợ cấu hình giá trị ban đầu." : "Add or remove form items dynamically. `add` function support config initial value."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-dynamic-form-items" title="Dynamic Form nest Items" of={DynamicFormNestItems} code={Demo15Source}>
        <DocMarkdown>{vi ? "Field động lồng nhau cần kế thừa `field`. Truyền `field.name` cho mục lồng nhau." : "Nest dynamic field need extends `field`. Pass `field.name` to nest item."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-dynamic-form-items-drag-sorting" title="Drag sorting" of={DragSorting} code={Demo16Source}>
        <DocMarkdown>{vi ? "Kết hợp [dnd-kit](https://github.com/clauderic/dnd-kit) với thao tác `move` do `Form.List` cung cấp để kéo thả sắp xếp các mục form động. `key` ổn định của mỗi field được dùng làm định danh kéo, và `move(from, to)` được gọi khi kết thúc kéo để sắp xếp lại các mục trong khi vẫn giữ giá trị form đồng bộ." : "Combine [dnd-kit](https://github.com/clauderic/dnd-kit) with the `move` operation provided by `Form.List` to drag and sort dynamic form items. Each field's stable `key` is used as the drag identifier, and `move(from, to)` is called on drag end to reorder items while keeping the form values in sync."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/modifiers</code>, <code>@dnd-kit/sortable</code>, <code>@dnd-kit/utilities</code></p>
      </DemoBox>
      <DemoBox id="form-demo-dynamic-form-items-complex" title="Complex Dynamic Form Item" of={ComplexDynamicFormItem} code={Demo17Source}>
        <DocMarkdown>{vi ? "Các kịch bản dùng nhiều Form.List lồng nhau." : "Multiple Form.List nested usage scenarios."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-nest-messages" title="Nest" of={Nest} code={Demo18Source}>
        <DocMarkdown>{vi ? "Prop `name` hỗ trợ cấu trúc dữ liệu lồng nhau. Tuỳ chỉnh mẫu thông báo xác thực bằng `validateMessages` hoặc `message`." : "`name` prop support nest data structure. Customize validate message template with `validateMessages` or `message`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-complex-form-control" title="complex form control" of={ComplexFormControl} code={Demo19Source}>
        <DocMarkdown>{[vi ? "Demo này cho thấy cách dùng `Form.Item` với nhiều control. `<Form.Item name=\"field\" />` chỉ bind control (Input/Select) là con duy nhất của nó. Hãy hình dung trường hợp sau: bạn thêm một đoạn văn bản mô tả sau Input, khi đó bạn phải bọc Input bằng một `<Form.Item name=\"field\">` bổ sung. Thuộc tính `style` của `Form.Item` có thể hữu ích để chỉnh bố cục mục form lồng nhau, hoặc dùng `<Form.Item noStyle />` để biến nó thành một component thuần chỉ bind form.\n\n" : "This demo shows how to use `Form.Item` with multiple controls. `<Form.Item name=\"field\" />` will only bind the control(Input/Select) which is the only children of it. Imagine this case: you added some text description after the Input, then you have to wrap the Input by an extra `<Form.Item name=\"field\">`. `style` property of `Form.Item` could be useful to modify the nested form item layout, or use `<Form.Item noStyle />` to turn it into a pure form-binded component.\n\n", "```diff\n- <Form.Item label=\"Field\" name=\"field\">\n-   <Input />\n- </Form.Item>\n+ <Form.Item label=\"Field\" htmlFor=\"field\">\n+   <Form.Item name=\"field\" noStyle><Input id=\"field\" /></Form.Item>\n+   {/* The nested item binds the input. */}\n+   <span>description</span>\n+ </Form.Item>\n```", vi ? "\n\nKhi `Form.Item` bên ngoài có label nhưng không có `name`, nó không thể suy ra ID của control lồng bên trong. Nếu label mô tả một control duy nhất, hãy đặt `htmlFor` trên mục bên ngoài và cùng `id` đó trên control lồng bên trong để giữ hành vi focus khi click label và liên kết với trình đọc màn hình.\n\nDemo này cho thấy ba cách dùng điển hình:\n\n- `Username`: phần tử bổ sung sau control, dùng `<Form.Item name=\"field\" noStyle />` bên trong `Form.Item` để bind Input.\n- `Address`: hai control trên cùng một dòng, dùng hai `<Form.Item name=\"field\" noStyle />` để bind từng control.\n- `BirthDate`: hai control trên cùng một dòng với thông báo lỗi độc lập, dùng hai `<Form.Item name=\"field\" noStyle />` để bind từng control, làm bố cục inline bằng cách tuỳ chỉnh thuộc tính `style`.\n\n> Lưu ý, trong trường hợp này, Form.Item có label không được còn thuộc tính `name` nào nữa.\n\nXem demo `Customized Form Controls` bên dưới để biết cách dùng nâng cao hơn." : "\n\nWhen the outer labeled `Form.Item` has no `name`, it cannot infer the nested control's ID. If the label describes a single control, set `htmlFor` on the outer item and the same `id` on the nested control to preserve label-click focus and screen reader association.\n\nThis demo shows three typical usages:\n\n- `Username`: extra elements after control, using `<Form.Item name=\"field\" noStyle />` inside `Form.Item` to bind Input.\n- `Address`: two controls in one line, using two `<Form.Item name=\"field\" noStyle />` to bind each control.\n- `BirthDate`: two controls in one line with independent error message, using two `<Form.Item name=\"field\" noStyle />` to bind each control, make layout inline by customizing `style` property.\n\n> Note that, in this case, no more `name` property should be left in Form.Item with label.\n\nSee the `Customized Form Controls` demo below for more advanced usage."].join('')}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-customized-form-controls" title="Customized Form Controls" of={CustomizedFormControls} code={Demo20Source}>
        <DocMarkdown>{vi ? "Các control tuỳ chỉnh hoặc của bên thứ ba cũng có thể dùng trong Form. Control phải tuân theo các quy ước sau:\n\n> - Có thuộc tính được điều khiển `value` hoặc tên khác bằng giá trị của [`valuePropName`](#formitem).\n> - Có sự kiện `onChange` hoặc một sự kiện có tên bằng giá trị của [`trigger`](#formitem).\n> - Forward ref hoặc truyền thuộc tính id vào dom để hỗ trợ phương thức `scrollToField`." : "Customized or third-party form controls can be used in Form, too. Controls must follow these conventions:\n\n> - It has a controlled property `value` or other name which is equal to the value of [`valuePropName`](#formitem).\n> - It has event `onChange` or an event which name is equal to the value of [`trigger`](#formitem).\n> - Forward the ref or pass the id property to dom to support the `scrollToField` method."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-global-state" title="Store Form Data into Upper Component" of={StoreFormDataIntoUpperComponent} code={Demo21Source}>
        <DocMarkdown>{vi ? "Chúng ta có thể lưu dữ liệu form vào component cấp trên hoặc [Redux](https://github.com/reactjs/redux) hoặc dva bằng cách dùng `onFieldsChange` và `fields`.\n\n`onFieldsChange` trả về một `FieldData[]` phẳng. Khi một field dùng đường dẫn tên dạng mảng, `FieldData.name` giữ nguyên đường dẫn đó thay vì chuyển thành object lồng nhau, giúp dễ xử lý từng mục field trong state bên ngoài hơn.\n\n**Lưu ý:** Lưu dữ liệu form ở cấp toàn cục [không phải là một thực hành tốt](https://github.com/reduxjs/redux/issues/1287#issuecomment-175351978). Bạn nên tránh làm vậy nếu không cần thiết." : "We can store form data into upper component or [Redux](https://github.com/reactjs/redux) or dva by using `onFieldsChange` and `fields`.\n\n`onFieldsChange` returns a flat `FieldData[]`. When a field uses an array name path, `FieldData.name` keeps that path instead of converting it into a nested object, making it easier to process each field entry in the external state.\n\n**Note:** Saving form data globally [is not a good practice](https://github.com/reduxjs/redux/issues/1287#issuecomment-175351978). You should avoid this if not necessary."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-form-context" title="Control between forms" of={ControlBetweenForms} code={Demo22Source}>
        <DocMarkdown>{vi ? "Dùng `Form.Provider` để xử lý dữ liệu giữa các form. Trong trường hợp này, nút submit nằm trong Modal, bên ngoài Form. Bạn có thể dùng `form.submit` để submit form. Ngoài ra, chúng tôi khuyến nghị dùng `<Button htmlType=\"submit\" />` gốc để submit form." : "Use `Form.Provider` to process data between forms. In this case, submit button is in the Modal which is out of Form. You can use `form.submit` to submit form. Besides, we recommend native `<Button htmlType=\"submit\" />` to submit a form."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-inline-login" title="Inline Login Form" of={InlineLoginForm} code={Demo23Source}>
        <DocMarkdown>{vi ? "Form đăng nhập inline thường dùng trong thanh điều hướng." : "Inline login form is often used in navigation bar."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-login" title="Login Form" of={LoginForm} code={Demo24Source}>
        <DocMarkdown>{vi ? "Form đăng nhập thông thường, có thể chứa nhiều phần tử hơn." : "Normal login form which can contain more elements."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-register" title="Registration" of={Registration} code={Demo25Source}>
        <DocMarkdown>{vi ? "Điền vào form này để tạo tài khoản mới cho bạn." : "Fill in this form to create a new account for you."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-advanced-search" title="Advanced search" of={AdvancedSearch} code={Demo26Source}>
        <DocMarkdown>{vi ? "Bố cục ba cột thường dùng cho tìm kiếm nâng cao trên bảng dữ liệu.\n\nVì độ rộng của label không cố định, bạn có thể cần điều chỉnh bằng cách tuỳ chỉnh style của nó." : "Three columns layout is often used for advanced searching of data table.\n\nBecause the width of label is not fixed, you may need to adjust it by customizing its style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-form-in-modal" title="Form in Modal to Create" of={FormInModalToCreate} code={Demo27Source}>
        <DocMarkdown>{vi ? "Khi người dùng truy cập một trang có danh sách các mục và muốn tạo mục mới. Trang có thể bật lên một form trong Modal, để người dùng điền form và tạo mục." : "When user visit a page with a list of items, and want to create a new item. The page can popup a form in Modal, then let user fill in the form to create an item."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-time-related-controls" title="Time-related Controls" of={TimeRelatedControls} code={Demo28Source}>
        <DocMarkdown>{vi ? "`value` của các component liên quan đến thời gian là một object `dayjs`, cần được xử lý trước khi gửi lên server." : "The `value` of time-related components is a `dayjs` object, which we need to pre-process it before we submit to server."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-without-form-create" title="Handle Form Data Manually" of={HandleFormDataManually} code={Demo29Source}>
        <DocMarkdown>{vi ? "`Form` sẽ tự động thu thập và xác thực dữ liệu form. Nhưng nếu bạn không cần tính năng này hoặc hành vi mặc định không đáp ứng nghiệp vụ của bạn, bạn có thể tự xử lý dữ liệu form." : "`Form` will collect and validate form data automatically. But if you don't need this feature or the default behavior cannot satisfy your business, you can handle form data manually."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-validate-static" title="Customized Validation" of={CustomizedValidation} code={Demo30Source}>
        <DocMarkdown>{vi ? "Chúng tôi cung cấp các thuộc tính như `validateStatus` `help` `hasFeedback` để tuỳ chỉnh trạng thái và thông báo xác thực của riêng bạn, mà không cần dùng Form.\n\n1. `validateStatus`: trạng thái xác thực của các component form, có thể là 'success', 'warning', 'error', 'validating'.\n2. `hasFeedback`: hiển thị icon phản hồi của control nhập liệu\n3. `help`: hiển thị thông báo xác thực." : "We provide properties like `validateStatus` `help` `hasFeedback` to customize your own validate status and message, without using Form.\n\n1. `validateStatus`: validate status of form components which could be 'success', 'warning', 'error', 'validating'.\n2. `hasFeedback`: display feed icon of input control\n3. `help`: display validate message."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-dynamic-rule" title="Dynamic Rules" of={DynamicRules} code={Demo31Source}>
        <DocMarkdown>{vi ? "Thực hiện các quy tắc kiểm tra khác nhau tuỳ theo từng tình huống." : "Perform different check rules according to different situations."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-form-dependencies" title="Dependencies" of={Dependencies} code={Demo32Source}>
        <DocMarkdown>{vi ? "Form.Item có thể đặt field liên quan thông qua thuộc tính `dependencies`. Khi giá trị của field liên quan thay đổi, việc xác thực và cập nhật sẽ được kích hoạt." : "Form.Item can set the associated field through the `dependencies` property. When the value of the associated field changes, the validation and update will be triggered."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-getvalueprops-normalize" title="getValueProps + normalize" of={GetValuePropsNormalize} code={Demo33Source}>
        <DocMarkdown>{vi ? "Bằng cách kết hợp `getValueProps` và `normalize`, có thể chuyển đổi định dạng của `value`, ví dụ chuyển timestamp thành object `dayjs` rồi truyền cho `DatePicker`." : "By combining `getValueProps` and `normalize`, it is possible to convert the format of `value`, such as converting the timestamp into a `dayjs` object and then passing it to the `DatePicker`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="form-demo-validate-scroll-to-field" title="Slide to error field" of={SlideToErrorField} code={Demo34Source}>
        <DocMarkdown>{vi ? "Khi xác thực thất bại hoặc cuộn thủ công đến field lỗi." : "When validation fails or manually scroll to the error field."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-validate-other" title="Other Form Controls" of={OtherFormControls} code={Demo35Source}>
        <DocMarkdown>{vi ? "Minh hoạ cấu hình xác thực cho các control form không xuất hiện trong các demo ở trên." : "Demonstration of validation configuration for form controls which are not shown in the demos above."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="form-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo36Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Form bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Form by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Form\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| colon | Cấu hình giá trị mặc định của `colon` cho Form.Item. Cho biết có hiển thị dấu hai chấm sau label hay không (chỉ có hiệu lực khi prop layout là horizontal) | boolean | true | ✓ |\n| disabled | Vô hiệu hoá component form, chỉ dùng được cho các component của thư viện | boolean | false | × |\n| component | Đặt phần tử render của Form. Không tạo DOM node khi là `false` | ComponentType \\| false | form | × |\n| fields | Điều khiển các field form thông qua quản lý state (như redux). Không khuyến nghị nếu không có nhu cầu mạnh. Xem [ví dụ](#form-demo-global-state) | [FieldData](#fielddata)\\[] | - | × |\n| form | Form instance được tạo bởi `Form.useForm()`. Tự động tạo khi không cung cấp | [FormInstance](#forminstance) | - | × |\n| feedbackIcons | Có thể truyền icon tuỳ chỉnh khi phần tử `Form.Item` có `hasFeedback` | [FeedbackIcons](#feedbackicons) | - | × |\n| initialValues | Đặt giá trị khi khởi tạo hoặc reset Form | object | - | × |\n| labelAlign | Căn chỉnh văn bản của label cho tất cả các mục | `left` \\| `right` | `right` |\n| labelWrap | Label có thể xuống dòng hay không | boolean | false | × |\n| labelCol | Bố cục label, giống component `<Col>`. Đặt giá trị `span` `offset` như `{span: 3, offset: 12}` hoặc `sm: {span: 3, offset: 12}` | object | - | × |\n| layout | Bố cục Form | `horizontal` \\| `vertical` \\| `inline` | `horizontal` | × |\n| name | Tên Form. Sẽ là tiền tố của `id` của Field | string | - | × |\n| preserve | Giữ giá trị field ngay cả khi field bị gỡ bỏ. Bạn có thể lấy giá trị field được giữ lại bằng `getFieldsValue(true)` | boolean | true | × |\n| requiredMark | Style dấu bắt buộc. Có thể dùng dấu bắt buộc hoặc dấu tuỳ chọn. Không thể cấu hình cho từng Form.Item vì đây là cấu hình cấp Form | boolean \\| `optional` \\| ((label: ReactNode, info: { required: boolean }) => ReactNode) | true | ✓ |\n| scrollToFirstError | Tự động cuộn đến field lỗi đầu tiên khi submit | boolean \\| [Options](https://github.com/stipsan/scroll-into-view-if-needed/tree/ece40bd9143f48caf4b99503425ecb16b0ad8249#options) \\| { focus: boolean } | false | ✓ |\n| size | Đặt kích thước component của field (chỉ component thư viện) | `small` \\| `medium` \\| `large` | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| tooltip | Cấu hình props của tooltip | TooltipProps & { icon?: ReactNode } | - | ✓ |\n| validateMessages | Mẫu thông báo xác thực, mô tả [xem bên dưới](#validatemessages) | ValidateMessages | - | ✓ |\n| validateTrigger | Cấu hình thời điểm trigger xác thực field | string \\| string\\[] | `onChange` | × |\n| variant | Variant của các component bên trong form | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| wrapperCol | Bố cục cho các control nhập liệu, giống `labelCol` | object | - | × |\n| onFieldsChange | Kích hoạt khi field được cập nhật | function(changedFields, allFields) | - | × |\n| onFinish | Kích hoạt sau khi submit form và xác thực dữ liệu thành công | function(values) | - | × |\n| onFinishFailed | Kích hoạt sau khi submit form và xác thực dữ liệu thất bại | function({ values, errorFields, outOfDate }) | - | × |\n| onValuesChange | Kích hoạt khi giá trị được cập nhật | function(changedValues, allValues) | - | × |\n| clearOnDestroy | Xoá giá trị form khi form bị unmount | boolean | false | × |\n\n> Nó chấp nhận tất cả props mà form gốc hỗ trợ ngoại trừ `onSubmit`.\n\n### validateMessages\n\nForm cung cấp các thông báo lỗi xác thực mặc định. Bạn có thể sửa mẫu bằng cách cấu hình thuộc tính `validateMessages`. Cách dùng phổ biến là cấu hình bản địa hoá:\n\n" : "## API\n\n### Form\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| colon | Configure the default value of `colon` for Form.Item. Indicates whether the colon after the label is displayed (only effective when prop layout is horizontal) | boolean | true | ✓ |\n| disabled | Set form component disable, only available for the library's components | boolean | false | × |\n| component | Set the Form rendering element. Do not create a DOM node for `false` | ComponentType \\| false | form | × |\n| fields | Control of form fields through state management (such as redux). Not recommended for non-strong demand. View [example](#form-demo-global-state) | [FieldData](#fielddata)\\[] | - | × |\n| form | Form control instance created by `Form.useForm()`. Automatically created when not provided | [FormInstance](#forminstance) | - | × |\n| feedbackIcons | Can be passed custom icons while `Form.Item` element has `hasFeedback` | [FeedbackIcons](#feedbackicons) | - | × |\n| initialValues | Set value by Form initialization or reset | object | - | × |\n| labelAlign | The text align of label of all items | `left` \\| `right` | `right` | ✓ |\n| labelWrap | whether label can be wrap | boolean | false | × |\n| labelCol | Label layout, like `<Col>` component. Set `span` `offset` value like `{span: 3, offset: 12}` or `sm: {span: 3, offset: 12}` | object | - | × |\n| layout | Form layout | `horizontal` \\| `vertical` \\| `inline` | `horizontal` | × |\n| name | Form name. Will be the prefix of Field `id` | string | - | × |\n| preserve | Keep field value even when field removed. You can get the preserve field value by `getFieldsValue(true)` | boolean | true | × |\n| requiredMark | Required mark style. Can use required mark or optional mark. You can not config to single Form.Item since this is a Form level config | boolean \\| `optional` \\| ((label: ReactNode, info: { required: boolean }) => ReactNode) | true | ✓ |\n| scrollToFirstError | Auto scroll to first failed field when submit | boolean \\| [Options](https://github.com/stipsan/scroll-into-view-if-needed/tree/ece40bd9143f48caf4b99503425ecb16b0ad8249#options) \\| { focus: boolean } | false | ✓ |\n| size | Set field component size (the library's components only) | `small` \\| `medium` \\| `large` | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| tooltip | Config tooltip props | TooltipProps & { icon?: ReactNode } | - | ✓ |\n| validateMessages | Validation prompt template, description [see below](#validatemessages) | ValidateMessages | - | ✓ |\n| validateTrigger | Config field validate trigger | string \\| string\\[] | `onChange` | × |\n| variant | Variant of components inside form | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| wrapperCol | The layout for input controls, same as `labelCol` | object | - | × |\n| onFieldsChange | Trigger when field updated | function(changedFields, allFields) | - | × |\n| onFinish | Trigger after submitting the form and verifying data successfully | function(values) | - | × |\n| onFinishFailed | Trigger after submitting the form and verifying data failed | function({ values, errorFields, outOfDate }) | - | × |\n| onValuesChange | Trigger when value updated | function(changedValues, allValues) | - | × |\n| clearOnDestroy | Clear form values when the form is unmounted | boolean | false | × |\n\n> It accepts all props which native forms support but `onSubmit`.\n\n### validateMessages\n\nForm provides default verification error messages. You can modify the template by configuring `validateMessages` property. A common usage is to configure localization:\n\n", "```jsx\nconst validateMessages = {\n  required: \"'${name}' is required!\",\n  // ...\n};\n\n<Form validateMessages={validateMessages} />;\n```", vi ? "\n\nNgoài ra, ConfigProvider cũng cung cấp phương án cấu hình toàn cục cho phép cấu hình thống nhất các mẫu thông báo lỗi:\n\n" : "\n\nBesides, ConfigProvider also provides a global configuration scheme that allows for uniform configuration error notification templates:\n\n", "```jsx\nconst validateMessages = {\n  required: \"'${name}' is Required!\",\n  // ...\n};\n\n<ConfigProvider form={{ validateMessages }}>\n  <Form />\n</ConfigProvider>;\n```", vi ? "\n\n## Form.Item\n\nComponent field của form dùng để bind dữ liệu hai chiều, xác thực, bố cục, v.v.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| colon | Dùng cùng `label`, có hiển thị `:` sau văn bản label hay không. | boolean | true |\n| dependencies | Đặt field phụ thuộc. Xem [bên dưới](#dependencies) | [NamePath](#namepath)\\[] | - |\n| extra | Thông báo nhắc bổ sung. Tương tự help. Ví dụ dùng: hiển thị đồng thời thông báo lỗi và thông báo nhắc | ReactNode | - |\n| getValueFromEvent | Chỉ định cách lấy giá trị từ event hoặc các tham số onChange khác | (..args: any\\[]) => any | - |\n| getValueProps | Props bổ sung cho component con (Không khuyến nghị tạo prop function động bằng `getValueProps`. Hãy truyền trực tiếp cho component con) | (value: any) => Record&lt;string, any> | - |\n| hasFeedback | Dùng cùng `validateStatus`, tuỳ chọn này chỉ định icon trạng thái xác thực. Khuyến nghị chỉ dùng với `Input`. Ngoài ra, có thể lấy icon phản hồi qua prop icons. | boolean \\| { icons: [FeedbackIcons](#feedbackicons) } | false |\n| help | Thông báo nhắc. Nếu không cung cấp, thông báo nhắc sẽ được tạo từ rule xác thực. | ReactNode | - |\n| hidden | Có ẩn Form.Item hay không (vẫn thu thập và xác thực giá trị) | boolean | false |\n| htmlFor | Đặt `htmlFor` của label con | string | - |\n| initialValue | Cấu hình giá trị mặc định của con. `initialValues` của Form có độ ưu tiên cao hơn khi xung đột | string | - |\n| label | Văn bản label. Khi không cần label nhưng cần căn chỉnh với dấu hai chấm, có thể đặt là null | ReactNode | - |\n| labelAlign | Căn chỉnh văn bản của label | `left` \\| `right` | `right` |\n| labelCol | Bố cục của label. Bạn có thể đặt `span` `offset` như `{span: 3, offset: 12}` hoặc `sm: {span: 3, offset: 12}` giống với `<Col>`. Bạn có thể đặt `labelCol` trên Form và nó sẽ không ảnh hưởng đến Item lồng bên trong. Nếu cả hai cùng tồn tại, ưu tiên Item | object | - |\n| messageVariables | Thông tin field xác thực mặc định, mô tả [xem bên dưới](#messagevariables) | Record&lt;string, string> | - |\n| name | Tên field, hỗ trợ mảng | [NamePath](#namepath) | - |\n| normalize | Chuẩn hoá giá trị từ giá trị của component trước khi truyền cho Form instance. Không hỗ trợ async | (value, prevValue, prevValues) => any | - |\n| noStyle | Không có style khi là `true`, dùng như một field control thuần. Sẽ kế thừa `validateStatus` của Form.Item cha nếu bản thân không cấu hình `validateStatus` | boolean | false |\n| preserve | Giữ giá trị field ngay cả khi field bị gỡ bỏ | boolean | true |\n| required | Hiển thị style bắt buộc. Khi không đặt, nó sẽ được tạo từ rule xác thực. Đặt `false` để tắt style này. | boolean | - |\n| rules | Các quy tắc xác thực field. Bấm [vào đây](#form-demo-basic) để xem ví dụ | [Rule](#rule)\\[] | - |\n| shouldUpdate | Logic cập nhật field tuỳ chỉnh. Xem [bên dưới](#shouldupdate) | boolean \\| (prevValue, curValue) => boolean | false |\n| tooltip | Cấu hình nội dung tooltip | ReactNode \\| (TooltipProps & { icon?: ReactNode }) | - |\n| trigger | Thời điểm thu thập giá trị của node con. Bấm [vào đây](#form-demo-customized-form-controls) để xem ví dụ | string | `onChange` |\n| validateDebounce | Số mili giây trì hoãn trước khi bắt đầu xác thực | number | - |\n| validateFirst | Có dừng xác thực ở rule lỗi đầu tiên của field này hay không. Sẽ xác thực song song khi cấu hình `parallel` | boolean \\| `parallel` | false |\n| validateStatus | Trạng thái xác thực. Nếu không cung cấp, nó sẽ được tạo từ rule xác thực. Các lựa chọn: `success` `warning` `error` `validating` | string | - |\n| validateTrigger | Thời điểm xác thực giá trị của node con | string \\| string\\[] | `onChange` |\n| valuePropName | Prop của node con, ví dụ prop của Switch hoặc Checkbox là `checked`. Prop này là lớp bọc của `getValueProps`, sẽ không còn hiệu lực sau khi tuỳ chỉnh `getValueProps` | string | `value` |\n| wrapperCol | Bố cục cho các control nhập liệu, giống `labelCol`. Bạn có thể đặt `wrapperCol` trên Form và nó sẽ không ảnh hưởng đến Item lồng bên trong. Nếu cả hai cùng tồn tại, ưu tiên Item | object | - |\n| layout | Bố cục mục form | `horizontal` \\| `vertical` | - |\n\nSau khi được bọc bởi `Form.Item` có thuộc tính `name`, các prop `value` (hoặc thuộc tính khác được định nghĩa bởi `valuePropName`) `onChange` (hoặc thuộc tính khác được định nghĩa bởi `trigger`) sẽ được thêm vào các control form, luồng dữ liệu form sẽ do Form xử lý, dẫn đến:\n\n1. Bạn không nên dùng `onChange` trên từng control form để **thu thập dữ liệu** (hãy dùng `onValuesChange` của Form), nhưng vẫn có thể lắng nghe `onChange`.\n2. Bạn không thể đặt giá trị cho từng control form qua prop `value` hoặc `defaultValue`, bạn nên đặt giá trị mặc định bằng `initialValues` của Form. Lưu ý `initialValues` không thể được cập nhật động bằng `setState`, trong trường hợp đó bạn nên dùng `setFieldsValue`.\n3. Bạn không nên gọi `setState` thủ công, hãy dùng `form.setFieldsValue` để thay đổi giá trị bằng code.\n\n### dependencies\n\nDùng khi có sự phụ thuộc giữa các field. Nếu một field có prop `dependencies`, field này sẽ tự động kích hoạt cập nhật và xác thực khi field upstream được cập nhật. Một tình huống phổ biến là form đăng ký người dùng có field \"mật khẩu\" và \"xác nhận mật khẩu\". Việc xác thực \"Xác nhận mật khẩu\" phụ thuộc vào field \"Mật khẩu\". Sau khi đặt `dependencies`, việc cập nhật field \"Mật khẩu\" sẽ kích hoạt lại xác thực của \"Xác nhận mật khẩu\". Bạn có thể tham khảo [các ví dụ](#form-demo-form-dependencies).\n\nKhông nên dùng `dependencies` cùng với `shouldUpdate`, vì có thể dẫn đến logic cập nhật xung đột.\n\n### FeedbackIcons\n\n`({ status: ValidateStatus, errors: ReactNode, warnings: ReactNode }) => Record<ValidateStatus, ReactNode>`\n\n### shouldUpdate\n\nForm chỉ cập nhật các component liên quan đến field đã thay đổi theo cách cập nhật tăng dần (incremental) nhằm tối ưu hiệu năng. Trong hầu hết trường hợp, bạn chỉ cần viết code hoặc xác thực bằng thuộc tính [`dependencies`](#dependencies). Trong một số trường hợp cụ thể, chẳng hạn khi một lựa chọn field mới xuất hiện cùng với việc giá trị field thay đổi, hoặc bạn chỉ muốn giữ một vùng nào đó được cập nhật theo cập nhật của form, bạn có thể chỉnh logic cập nhật của Form.Item thông qua `shouldUpdate`.\n\nKhi `shouldUpdate` là `true`, mọi cập nhật của Form sẽ khiến Form.Item được render lại. Điều này rất hữu ích để render tuỳ chỉnh một số vùng. Cần lưu ý rằng component con phải được trả về trong một function, nếu không `shouldUpdate` sẽ không hoạt động đúng:\n\n" : "\n\n## Form.Item\n\nForm field component for data bidirectional binding, validation, layout, and so on.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| colon | Used with `label`, whether to display `:` after label text. | boolean | true |\n| dependencies | Set the dependency field. See [below](#dependencies) | [NamePath](#namepath)\\[] | - |\n| extra | The extra prompt message. It is similar to help. Usage example: to display error message and prompt message at the same time | ReactNode | - |\n| getValueFromEvent | Specify how to get value from event or other onChange arguments | (..args: any\\[]) => any | - |\n| getValueProps | Additional props with sub component (It's not recommended to generate dynamic function prop by `getValueProps`. Please pass it to child component directly) | (value: any) => Record&lt;string, any> | - |\n| hasFeedback | Used with `validateStatus`, this option specifies the validation status icon. Recommended to be used only with `Input`. Also, It can get feedback icons via icons prop. | boolean \\| { icons: [FeedbackIcons](#feedbackicons) } | false |\n| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | ReactNode | - |\n| hidden | Whether to hide Form.Item (still collect and validate value) | boolean | false |\n| htmlFor | Set sub label `htmlFor` | string | - |\n| initialValue | Config sub default value. Form `initialValues` get higher priority when conflict | string | - |\n| label | Label text. When there is no need for a label but it needs to be aligned with a colon, it can be set to null | ReactNode | - |\n| labelAlign | The text alignment of the label | `left` \\| `right` | `right` |\n| labelCol | The layout of label. You can set `span` `offset` to something like `{span: 3, offset: 12}` or `sm: {span: 3, offset: 12}` same as with `<Col>`. You can set `labelCol` on Form which will not affect nest Item. If both exists, use Item first | object | - |\n| messageVariables | The default validate field info, description [see below](#messagevariables) | Record&lt;string, string> | - |\n| name | Field name, support array | [NamePath](#namepath) | - |\n| normalize | Normalize value from component value before passing to Form instance. Do not support async | (value, prevValue, prevValues) => any | - |\n| noStyle | No style for `true`, used as a pure field control. Will inherit parent Form.Item `validateStatus` if self `validateStatus` not configured | boolean | false |\n| preserve | Keep field value even when field removed | boolean | true |\n| required | Display required style. When not set, it will be generated by the validation rule. Set it to `false` to disable the style. | boolean | - |\n| rules | Rules for field validation. Click [here](#form-demo-basic) to see an example | [Rule](#rule)\\[] | - |\n| shouldUpdate | Custom field update logic. See [below](#shouldupdate) | boolean \\| (prevValue, curValue) => boolean | false |\n| tooltip | Config tooltip content | ReactNode \\| (TooltipProps & { icon?: ReactNode }) | - |\n| trigger | When to collect the value of children node. Click [here](#form-demo-customized-form-controls) to see an example | string | `onChange` |\n| validateDebounce | Delay milliseconds to start validation | number | - |\n| validateFirst | Whether stop validate on first rule of error for this field. Will parallel validate when `parallel` configured | boolean \\| `parallel` | false |\n| validateStatus | The validation status. If not provided, it will be generated by validation rule. options: `success` `warning` `error` `validating` | string | - |\n| validateTrigger | When to validate the value of children node | string \\| string\\[] | `onChange` |\n| valuePropName | Props of children node, for example, the prop of Switch or Checkbox is `checked`. This prop is an encapsulation of `getValueProps`, which will be invalid after customizing `getValueProps` | string | `value` |\n| wrapperCol | The layout for input controls, same as `labelCol`. You can set `wrapperCol` on Form which will not affect nest Item. If both exists, use Item first | object | - |\n| layout | Form item layout | `horizontal` \\| `vertical` | - |\n\nAfter wrapped by `Form.Item` with `name` property, `value`(or other property defined by `valuePropName`) `onChange`(or other property defined by `trigger`) props will be added to form controls, the flow of form data will be handled by Form which will cause:\n\n1. You shouldn't use `onChange` on each form control to **collect data**(use `onValuesChange` of Form), but you can still listen to `onChange`.\n2. You cannot set value for each form control via `value` or `defaultValue` prop, you should set default value with `initialValues` of Form. Note that `initialValues` cannot be updated by `setState` dynamically, you should use `setFieldsValue` in that situation.\n3. You shouldn't call `setState` manually, please use `form.setFieldsValue` to change value programmatically.\n\n### dependencies\n\nUsed when there are dependencies between fields. If a field has the `dependencies` prop, this field will automatically trigger updates and validations when upstream is updated. A common scenario is a user registration form with \"password\" and \"confirm password\" fields. The \"Confirm Password\" validation depends on the \"Password\" field. After setting `dependencies`, the \"Password\" field update will re-trigger the validation of \"Check Password\". You can refer [examples](#form-demo-form-dependencies).\n\n`dependencies` shouldn't be used together with `shouldUpdate`, since it may result in conflicting update logic.\n\n### FeedbackIcons\n\n`({ status: ValidateStatus, errors: ReactNode, warnings: ReactNode }) => Record<ValidateStatus, ReactNode>`\n\n### shouldUpdate\n\nForm updates only the modified field-related components for performance optimization purposes by incremental update. In most cases, you only need to write code or do validation with the [`dependencies`](#dependencies) property. In some specific cases, such as when a new field option appears with a field value changed, or you just want to keep some area updating by form update, you can modify the update logic of Form.Item via the `shouldUpdate`.\n\nWhen `shouldUpdate` is `true`, any Form update will cause the Form.Item to be re-rendered. This is very helpful for custom rendering some areas. It should be noted that the child component should be returned in a function, otherwise `shouldUpdate` won't behave correctly:\n\n", "```jsx\n<Form.Item shouldUpdate>\n  {() => {\n    return <pre>{JSON.stringify(form.getFieldsValue(), null, 2)}</pre>;\n  }}\n</Form.Item>\n```", vi ? "\n\nBạn có thể xem [ví dụ](#form-demo-inline-login) để biết chi tiết.\n\nKhi `shouldUpdate` là một function, nó sẽ được gọi mỗi khi giá trị form cập nhật, nhận vào giá trị gốc và giá trị hiện tại để so sánh. Điều này rất hữu ích để render các field bổ sung dựa trên giá trị:\n\n" : "\n\nYou can ref [example](#form-demo-inline-login) to see detail.\n\nWhen `shouldUpdate` is a function, it will be called by form values update. Providing original values and current value to compare. This is very helpful for rendering additional fields based on values:\n\n", "```jsx\n<Form.Item shouldUpdate={(prevValues, curValues) => prevValues.additional !== curValues.additional}>\n  {() => {\n    return (\n      <Form.Item name=\"other\">\n        <Input />\n      </Form.Item>\n    );\n  }}\n</Form.Item>\n```", vi ? "\n\nBạn có thể xem [ví dụ](#form-demo-control-hooks) để biết chi tiết.\n\n### messageVariables\n\nBạn có thể sửa thông tin xác thực mặc định của Form.Item thông qua `messageVariables`.\n\n" : "\n\nYou can ref [example](#form-demo-control-hooks) to see detail.\n\n### messageVariables\n\nYou can modify the default verification information of Form.Item through `messageVariables`.\n\n", "```jsx\n<Form>\n  <Form.Item\n    messageVariables={{ another: 'good' }}\n    label=\"user\"\n    rules={[{ required: true, message: '${another} is required' }]}\n  >\n    <Input />\n  </Form.Item>\n  <Form.Item\n    messageVariables={{ label: 'good' }}\n    label={<span>user</span>}\n    rules={[{ required: true, message: '${label} is required' }]}\n  >\n    <Input />\n  </Form.Item>\n</Form>\n```", vi ? "\n\nKhi không muốn chuyển đổi `${}`, bạn có thể dùng `\\\\${}` để bỏ qua:\n\n" : "\n\nWhen you don't want to convert `${}`, you can use `\\\\${}` to skip:\n\n", "```jsx\n{ required: true, message: '${label} is convert, \\\\${label} is not convert' }\n\n// good is convert, ${label} is not convert\n```", vi ? "\n\n## Form.List\n\nCung cấp khả năng quản lý mảng cho các field.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| children | Hàm render | (fields: Field\\[], operation: { add, remove, move }, meta: { errors }) => React.ReactNode | - |\n| initialValue | Cấu hình giá trị mặc định của con. `initialValues` của Form có độ ưu tiên cao hơn khi xung đột | any\\[] | - |\n| name | Tên field, hỗ trợ mảng. List cũng là một field, nên `getFieldsValue` sẽ trả về tất cả giá trị. Bạn có thể đổi logic này qua [cấu hình](#getfieldsvalue) | [NamePath](#namepath) | - |\n| rules | Các quy tắc xác thực, chỉ hỗ trợ validator tuỳ chỉnh. Nên dùng cùng [ErrorList](#formerrorlist) | { validator, message }\\[] | - |\n\n" : "\n\n## Form.List\n\nProvides array management for fields.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| children | Render function | (fields: Field\\[], operation: { add, remove, move }, meta: { errors }) => React.ReactNode | - |\n| initialValue | Config sub default value. Form `initialValues` get higher priority when conflict | any\\[] | - |\n| name | Field name, support array. List is also a field, so it will return all the values by `getFieldsValue`. You can change this logic by [config](#getfieldsvalue) | [NamePath](#namepath) | - |\n| rules | Validate rules, only support customize validator. Should work with [ErrorList](#formerrorlist) | { validator, message }\\[] | - |\n\n", "```tsx\n<Form.List>\n  {(fields) => (\n    <div>\n      {fields.map((field) => (\n        <Form.Item {...field}>\n          <Input />\n        </Form.Item>\n      ))}\n    </div>\n  )}\n</Form.List>\n```", vi ? "\n\nLưu ý: Bạn không nên cấu hình `initialValue` của Form.Item bên trong Form.List. Nó luôn nên được cấu hình bởi `initialValue` của Form.List hoặc `initialValues` của Form.\n\n## operation\n\nMột số hàm thao tác trong dạng render của Form.List.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| add | Thêm mục form | (defaultValue?: any, insertIndex?: number) => void | insertIndex |\n| move | Di chuyển mục form | (from: number, to: number) => void | - |\n| remove | Xoá mục form | (index: number \\| number\\[]) => void | number\\[] |\n\n## Form.ErrorList\n\nHiển thị các thông báo lỗi, chỉ nên dùng với `rules` của Form.List. Xem [ví dụ](#form-demo-dynamic-form-item).\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| -------- | ----------- | ------------ | ------- |\n| errors | Danh sách lỗi | ReactNode\\[] | - |\n\n## Form.Provider\n\nCung cấp liên kết giữa các form. Nếu một form con có prop `name` cập nhật, nó sẽ tự động kích hoạt các sự kiện liên quan của Provider. Xem [ví dụ](#form-demo-form-context).\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| onFormChange | Kích hoạt khi một field của form con cập nhật | function(formName: string, info: { changedFields, forms }) | - |\n| onFormFinish | Kích hoạt khi một form con submit | function(formName: string, info: { values, forms }) | - |\n\n" : "\n\nNote: You should not configure Form.Item `initialValue` under Form.List. It always should be configured by Form.List `initialValue` or Form `initialValues`.\n\n## operation\n\nSome operator functions in render form of Form.List.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| add | add form item | (defaultValue?: any, insertIndex?: number) => void | insertIndex |\n| move | move form item | (from: number, to: number) => void | - |\n| remove | remove form item | (index: number \\| number\\[]) => void | number\\[] |\n\n## Form.ErrorList\n\nShow error messages, should only work with `rules` of Form.List. See [example](#form-demo-dynamic-form-item).\n\n| Property | Description | Type | Default |\n| -------- | ----------- | ------------ | ------- |\n| errors | Error list | ReactNode\\[] | - |\n\n## Form.Provider\n\nProvide linkage between forms. If a sub form with `name` prop update, it will auto trigger Provider related events. See [example](#form-demo-form-context).\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| onFormChange | Triggered when a sub form field updates | function(formName: string, info: { changedFields, forms }) | - |\n| onFormFinish | Triggered when a sub form submits | function(formName: string, info: { values, forms }) | - |\n\n", "```jsx\n<Form.Provider\n  onFormFinish={(name) => {\n    if (name === 'form1') {\n      // Do something...\n    }\n  }}\n>\n  <Form name=\"form1\">...</Form>\n  <Form name=\"form2\">...</Form>\n</Form.Provider>\n```", vi ? "\n\n### FormInstance\n\n| Tên | Mô tả | Kiểu |\n| --- | --- | --- |\n| getFieldError | Lấy các thông báo lỗi theo tên field | (name: [NamePath](#namepath)) => string\\[] |\n| getFieldInstance | Lấy instance của field | (name: [NamePath](#namepath)) => any |\n| getFieldsError | Lấy các thông báo lỗi theo danh sách tên field. Trả về dưới dạng mảng | (nameList?: [NamePath](#namepath)\\[]) => FieldError\\[] |\n| getFieldsValue | Lấy giá trị theo một tập tên field. Trả về theo cấu trúc tương ứng. Mặc định trả về giá trị của field đã mount, nhưng bạn có thể dùng `getFieldsValue(true)` để lấy tất cả giá trị | [GetFieldsValue](#getfieldsvalue) |\n| getFieldValue | Lấy giá trị theo tên field | (name: [NamePath](#namepath)) => any |\n| isFieldsTouched | Kiểm tra các field đã được thao tác hay chưa. Kiểm tra tất cả field đã được touched khi `allTouched` là `true` | (nameList?: [NamePath](#namepath)\\[], allTouched?: boolean) => boolean |\n| isFieldTouched | Kiểm tra một field đã được thao tác hay chưa | (name: [NamePath](#namepath)) => boolean |\n| isFieldValidating | Kiểm tra field có đang được xác thực hay không | (name: [NamePath](#namepath)) => boolean |\n| resetFields | Reset các field về `initialValues` | (fields?: [NamePath](#namepath)\\[]) => void |\n| scrollToField | Cuộn đến vị trí của field | (name: [NamePath](#namepath), options: [ScrollOptions](https://github.com/stipsan/scroll-into-view-if-needed/tree/ece40bd9143f48caf4b99503425ecb16b0ad8249#options) \\| { focus: boolean }) => void |\n| setFields | Đặt trạng thái các field | (fields: [FieldData](#fielddata)\\[]) => void |\n| setFieldValue | Đặt giá trị field (Sẽ được truyền trực tiếp vào form store và **reset thông báo xác thực**. Nếu không muốn sửa object được truyền vào, hãy clone trước) | (name: [NamePath](#namepath), value: any) => void |\n| setFieldsValue | Đặt giá trị các field (Sẽ được truyền trực tiếp vào form store và **reset thông báo xác thực**. Nếu không muốn sửa object được truyền vào, hãy clone trước). Dùng `setFieldValue` thay thế nếu bạn chỉ muốn cấu hình một giá trị đơn trong Form.List | (values) => void |\n| submit | Submit form. Giống như bấm nút `submit` | () => void |\n| validateFields | Xác thực các field. Dùng `recursive` để xác thực tất cả field trong đường dẫn | (nameList?: [NamePath](#namepath)\\[], config?: [ValidateConfig](#validatefields)) => Promise |\n\n#### validateFields\n\n" : "\n\n### FormInstance\n\n| Name | Description | Type |\n| --- | --- | --- |\n| getFieldError | Get the error messages by the field name | (name: [NamePath](#namepath)) => string\\[] |\n| getFieldInstance | Get field instance | (name: [NamePath](#namepath)) => any |\n| getFieldsError | Get the error messages by the fields name. Return as an array | (nameList?: [NamePath](#namepath)\\[]) => FieldError\\[] |\n| getFieldsValue | Get values by a set of field names. Return according to the corresponding structure. Default return mounted field value, but you can use `getFieldsValue(true)` to get all values | [GetFieldsValue](#getfieldsvalue) |\n| getFieldValue | Get the value by the field name | (name: [NamePath](#namepath)) => any |\n| isFieldsTouched | Check if fields have been operated. Check if all fields is touched when `allTouched` is `true` | (nameList?: [NamePath](#namepath)\\[], allTouched?: boolean) => boolean |\n| isFieldTouched | Check if a field has been operated | (name: [NamePath](#namepath)) => boolean |\n| isFieldValidating | Check field if is in validating | (name: [NamePath](#namepath)) => boolean |\n| resetFields | Reset fields to `initialValues` | (fields?: [NamePath](#namepath)\\[]) => void |\n| scrollToField | Scroll to field position | (name: [NamePath](#namepath), options: [ScrollOptions](https://github.com/stipsan/scroll-into-view-if-needed/tree/ece40bd9143f48caf4b99503425ecb16b0ad8249#options) \\| { focus: boolean }) => void |\n| setFields | Set fields status | (fields: [FieldData](#fielddata)\\[]) => void |\n| setFieldValue | Set fields value(Will directly pass to form store and **reset validation message**. If you do not want to modify passed object, please clone first) | (name: [NamePath](#namepath), value: any) => void |\n| setFieldsValue | Set fields value(Will directly pass to form store and **reset validation message**. If you do not want to modify passed object, please clone first). Use `setFieldValue` instead if you want to only config single value in Form.List | (values) => void |\n| submit | Submit the form. It's same as click `submit` button | () => void |\n| validateFields | Validate fields. Use `recursive` to validate all the field in the path | (nameList?: [NamePath](#namepath)\\[], config?: [ValidateConfig](#validatefields)) => Promise |\n\n#### validateFields\n\n", "```tsx\nexport interface ValidateConfig {\n  // Only validate content and not show error message on UI.\n  validateOnly?: boolean;\n  // Recursively validate the provided `nameList` and its sub-paths.\n  recursive?: boolean;\n  // Validate dirty fields (touched + validated).\n  // It's useful to validate fields only when they are touched or validated.\n  dirty?: boolean;\n}\n```", vi ? "\n\nVí dụ giá trị trả về:\n\n" : "\n\nreturn sample:\n\n", "```jsx\nvalidateFields()\n  .then((values) => {\n    /*\n  values:\n    {\n      username: 'username',\n      password: 'password',\n    }\n  */\n  })\n  .catch((errorInfo) => {\n    /*\n    errorInfo:\n      {\n        values: {\n          username: 'username',\n          password: 'password',\n        },\n        errorFields: [\n          { name: ['password'], errors: ['Please input your Password!'] },\n        ],\n        outOfDate: false,\n      }\n    */\n  });\n```", vi ? "\n\n## Hooks\n\n### Form.useForm\n\n`type Form.useForm = (): [FormInstance]`\n\nTạo Form instance để duy trì data store.\n\n### Form.useFormInstance\n\n`type Form.useFormInstance = (): FormInstance`\n\nLấy form instance của context hiện tại để tránh truyền qua props giữa các component:\n\n" : "\n\n## Hooks\n\n### Form.useForm\n\n`type Form.useForm = (): [FormInstance]`\n\nCreate Form instance to maintain data store.\n\n### Form.useFormInstance\n\n`type Form.useFormInstance = (): FormInstance`\n\nGet current context form instance to avoid pass as props between components:\n\n", "```tsx\nconst Sub = () => {\n  const form = Form.useFormInstance();\n\n  return <Button onClick={() => form.setFieldsValue({})} />;\n};\n\nexport default () => {\n  const [form] = Form.useForm();\n\n  return (\n    <Form form={form}>\n      <Sub />\n    </Form>\n  );\n};\n```", vi ? "\n\n### Form.useWatch\n\n`type Form.useWatch = (namePath: NamePath | (selector: (values: Store) => any), formInstance?: FormInstance | WatchOptions): Value`\n\n`Form.useWatch` cũng nhận hàm `selector`.\n\nTheo dõi giá trị của một field. Bạn có thể dùng nó để tương tác với các hook khác như `useSWR` nhằm giảm chi phí phát triển:\n\n" : "\n\n### Form.useWatch\n\n`type Form.useWatch = (namePath: NamePath | (selector: (values: Store) => any), formInstance?: FormInstance | WatchOptions): Value`\n\n`Form.useWatch` also accepts a `selector` function.\n\nWatch the value of a field. You can use this to interact with other hooks like `useSWR` to reduce development costs:\n\n", "```tsx\nconst Demo = () => {\n  const [form] = Form.useForm();\n  const userName = Form.useWatch('username', form);\n\n  const { data: options } = useSWR(`/api/user/${userName}`, fetcher);\n\n  return (\n    <Form form={form}>\n      <Form.Item name=\"username\">\n        <AutoComplete options={options} />\n      </Form.Item>\n    </Form>\n  );\n};\n```", vi ? "\n\nNếu component của bạn được bọc bởi `Form.Item`, bạn có thể bỏ qua tham số thứ hai, `Form.useWatch` sẽ tự động tìm `FormInstance` gần nhất.\n\nMặc định `useWatch` chỉ theo dõi field đã đăng ký. Nếu muốn theo dõi field chưa đăng ký, hãy dùng `preserve`:\n\n" : "\n\nIf your component is wrapped by `Form.Item`, you can omit the second argument, `Form.useWatch` will find the nearest `FormInstance` automatically.\n\nBy default `useWatch` only watches the registered field. If you want to watch the unregistered field, please use `preserve`:\n\n", "```tsx\nconst Demo = () => {\n  const [form] = Form.useForm();\n\n  const age = Form.useWatch('age', { form, preserve: true });\n  console.log(age);\n\n  return (\n    <div>\n      <Button onClick={() => form.setFieldValue('age', 2)}>Update</Button>\n      <Form form={form}>\n        <Form.Item name=\"name\">\n          <Input />\n        </Form.Item>\n      </Form>\n    </div>\n  );\n};\n```", vi ? "\n\n### Form.Item.useStatus\n\n`type Form.Item.useStatus = (): { status: ValidateStatus | undefined, errors: ReactNode[], warnings: ReactNode[] }`\n\nHook `Form.Item.useStatus` trả về trạng thái xác thực của một Form.Item. Khi dùng bên ngoài Form.Item, nó trả về `undefined` cho trường `status`. Các trường `errors` và `warnings` cho biết thông báo lỗi và cảnh báo của Form.Item:\n\n" : "\n\n### Form.Item.useStatus\n\n`type Form.Item.useStatus = (): { status: ValidateStatus | undefined, errors: ReactNode[], warnings: ReactNode[] }`\n\nThe `Form.Item.useStatus` hook returns the validation status of a Form.Item. When used outside Form.Item, it returns `undefined` for the `status` field. The `errors` and `warnings` fields give error and warning messages of Form.Item:\n\n", "```tsx\nconst CustomInput = ({ value, onChange }) => {\n  const { status, errors } = Form.Item.useStatus();\n  return (\n    <input\n      value={value}\n      onChange={onChange}\n      className={`custom-input-${status}`}\n      placeholder={(errors.length && errors[0]) || ''}\n    />\n  );\n};\n\nexport default () => (\n  <Form>\n    <Form.Item name=\"username\">\n      <CustomInput />\n    </Form.Item>\n  </Form>\n);\n```", vi ? "\n\n#### Khác biệt so với các cách lấy dữ liệu khác\n\nForm chỉ cập nhật Field đã thay đổi để tránh vấn đề hiệu năng khi làm mới toàn bộ. Do đó bạn không thể lấy giá trị thời gian thực bằng `getFieldsValue` trong lúc render. Còn `useWatch` sẽ render lại component hiện tại để đồng bộ với giá trị mới nhất. Bạn cũng có thể dùng renderProps của Field để có hiệu năng tốt hơn nếu chỉ muốn render có điều kiện. Nếu component không cần quan tâm đến thay đổi giá trị field, bạn có thể dùng `onValuesChange` để đưa cho component cha nhằm tránh component hiện tại bị render lại.\n\n## Interface\n\n### NamePath\n\n`string | number | (string | number)[]`\n\n### GetFieldsValue\n\n`getFieldsValue` cung cấp các phương thức overload:\n\n#### getFieldsValue(nameList?: true | [NamePath](#namepath)\\[], filterFunc?: FilterFunc)\n\nKhi `nameList` rỗng, trả về tất cả field đã đăng ký, bao gồm giá trị của List (kể cả khi List không có Item con).\n\nKhi `nameList` là `true`, trả về tất cả giá trị trong store, bao gồm cả field chưa đăng ký. Ví dụ, nếu bạn đặt giá trị của một Item chưa đăng ký qua `setFieldsValue`, bạn cũng có thể lấy tất cả giá trị qua `true`.\n\nKhi `nameList` là một mảng, trả về giá trị của đường dẫn được chỉ định. Lưu ý `nameList` là một mảng lồng nhau. Ví dụ, bạn cần giá trị của một đường dẫn nào đó như sau:\n\n" : "\n\n#### Difference from other data fetching methods\n\nForm only update the Field which changed to avoid full refresh perf issue. Thus you can not get real time value with `getFieldsValue` in render. And `useWatch` will rerender current component to sync with latest value. You can also use Field renderProps to get better performance if only want to do conditional render. If component no need care field value change, you can use `onValuesChange` to give to parent component to avoid current one rerender.\n\n## Interface\n\n### NamePath\n\n`string | number | (string | number)[]`\n\n### GetFieldsValue\n\n`getFieldsValue` provides overloaded methods:\n\n#### getFieldsValue(nameList?: true | [NamePath](#namepath)\\[], filterFunc?: FilterFunc)\n\nWhen `nameList` is empty, return all registered fields, including values of List (even if List has no Item children).\n\nWhen `nameList` is `true`, return all values in store, including unregistered fields. For example, if you set the value of an unregistered Item through `setFieldsValue`, you can also get all values through `true`.\n\nWhen `nameList` is an array, return the value of the specified path. Note that `nameList` is a nested array. For example, you need the value of a certain path as follows:\n\n", "```tsx\n// Single path\nform.getFieldsValue([['user', 'age']]);\n\n// multiple path\nform.getFieldsValue([\n  ['user', 'age'],\n  ['preset', 'account'],\n]);\n```", vi ? "\n\n#### getFieldsValue({ filter?: FilterFunc })\n\n### FilterFunc\n\nĐể lọc một số giá trị field nhất định, `meta` sẽ cung cấp thông tin liên quan đến các field. Ví dụ, có thể dùng để lấy các giá trị chỉ được người dùng chỉnh sửa, v.v.\n\n" : "\n\n#### getFieldsValue({ filter?: FilterFunc })\n\n### FilterFunc\n\nTo filter certain field values, `meta` will provide information related to the fields. For example, it can be used to retrieve values that have only been modified by the user, and so on.\n\n", "```tsx\ntype FilterFunc = (meta: { touched: boolean; validating: boolean }) => boolean;\n```", vi ? "\n\n### FieldData\n\n| Thuộc tính | Mô tả | Kiểu |\n| ---------- | ------------------------ | ------------------------ |\n| errors | Các thông báo lỗi | string\\[] |\n| warnings | Các thông báo cảnh báo | string\\[] |\n| name | Đường dẫn tên field | [NamePath](#namepath)\\[] |\n| touched | Đã được thao tác hay chưa | boolean |\n| validating | Có đang được xác thực hay không | boolean |\n| value | Giá trị field | any |\n\n### Rule\n\nRule hỗ trợ một object cấu hình, hoặc một function trả về object cấu hình:\n\n" : "\n\n### FieldData\n\n| Property | Description | Type |\n| ---------- | ------------------------ | ------------------------ |\n| errors | Error messages | string\\[] |\n| warnings | Warning messages | string\\[] |\n| name | Field name path | [NamePath](#namepath)\\[] |\n| touched | Whether is operated | boolean |\n| validating | Whether is in validating | boolean |\n| value | Field value | any |\n\n### Rule\n\nRule supports a config object, or a function returning config object:\n\n", "```tsx\ntype Rule = RuleConfig | ((form: FormInstance) => RuleConfig);\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu |\n| --- | --- | --- |\n| defaultField | Rule xác thực cho tất cả phần tử mảng, có hiệu lực khi `type` là `array` | [rule](#rule) |\n| enum | Khớp giá trị enum. Bạn cần đặt `type` là `enum` để bật tính năng này | any\\[] |\n| fields | Rule xác thực cho các phần tử con, có hiệu lực khi `type` là `array` hoặc `object` | Record&lt;string, [rule](#rule)> |\n| len | Độ dài của string, number, array | number |\n| max | Yêu cầu `type`: độ dài tối đa của `string`, `number`, `array` | number |\n| message | Thông báo lỗi. Sẽ tự tạo từ [mẫu](#validatemessages) nếu không cung cấp | string \\| ReactElement |\n| min | Yêu cầu `type`: độ dài tối thiểu của `string`, `number`, `array` | number |\n| pattern | Mẫu regex | RegExp |\n| required | Field bắt buộc | boolean |\n| transform | Chuyển đổi giá trị theo rule trước khi xác thực | (value) => any |\n| type | Thường là `string` \\|`number` \\|`boolean` \\|`url` \\| `email` \\| `tel`. | string |\n| validateTrigger | Đặt sự kiện trigger xác thực. Phải là tập con của `validateTrigger` trong Form.Item | string \\| string\\[] |\n| validator | Tuỳ chỉnh rule xác thực. Chấp nhận Promise làm giá trị trả về. Xem [ví dụ](#form-demo-register) | ([rule](#rule), value) => Promise |\n| warningOnly | Chỉ cảnh báo. Không chặn việc submit form | boolean |\n| whitespace | Thất bại nếu chỉ có khoảng trắng, chỉ hoạt động với rule `type: 'string'` | boolean |\n\n### WatchOptions\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| form | Instance của Form | FormInstance | Current form in context |\n| preserve | Có theo dõi field không có `Form.Item` khớp hay không | boolean | false |\n\n## Semantic DOM" : "\n\n| Property | Description | Type |\n| --- | --- | --- |\n| defaultField | Validate rule for all array elements, valid when `type` is `array` | [rule](#rule) |\n| enum | Match enum value. You need to set `type` to `enum` to enable this | any\\[] |\n| fields | Validate rule for child elements, valid when `type` is `array` or `object` | Record&lt;string, [rule](#rule)> |\n| len | Length of string, number, array | number |\n| max | `type` required: max length of `string`, `number`, `array` | number |\n| message | Error message. Will auto generate by [template](#validatemessages) if not provided | string \\| ReactElement |\n| min | `type` required: min length of `string`, `number`, `array` | number |\n| pattern | Regex pattern | RegExp |\n| required | Required field | boolean |\n| transform | Transform value to the rule before validation | (value) => any |\n| type | Normally `string` \\|`number` \\|`boolean` \\|`url` \\| `email` \\| `tel`. | string |\n| validateTrigger | Set validate trigger event. Must be the sub set of `validateTrigger` in Form.Item | string \\| string\\[] |\n| validator | Customize validation rule. Accept Promise as return. See [example](#form-demo-register) | ([rule](#rule), value) => Promise |\n| warningOnly | Warning only. Not block form submit | boolean |\n| whitespace | Failed if only has whitespace, only work with `type: 'string'` rule | boolean |\n\n### WatchOptions\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| form | Form instance | FormInstance | Current form in context |\n| preserve | Whether to watch the field which has no matched `Form.Item` | boolean | false |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo37 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Form" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Vì sao `disabled` của Form không vô hiệu hoá được Segmented?\n\nSegmented được thiết kế là component hiển thị dữ liệu, không phải component control của form. Mặc dù nó có thể dùng như một control form tương tự Radio, nhưng nó không được thiết kế cho mục đích này. Do đó, hành vi của nó giống component Tabs hơn và sẽ không bị vô hiệu hoá bởi prop `disabled` của Form.\n\n### Vì sao Switch, Checkbox không gắn được dữ liệu?\n\nForm.Item mặc định bind giá trị vào prop `value`, nhưng prop giá trị của Switch hoặc Checkbox là `checked`. Bạn có thể dùng `valuePropName` để đổi prop giá trị được bind.\n\n" : "## FAQ\n\n### Why can't Segmented be disabled by Form `disabled`?\n\nSegmented is designed as a data display component, not a form control component. Although it can be used as a form control similar to Radio, it was not designed for this purpose. Therefore, its behavior is more similar to the Tabs component and will not be disabled by Form's `disabled` prop.\n\n### Why can't Switch, Checkbox bind data?\n\nForm.Item default bind value to `value` prop, but Switch or Checkbox value prop is `checked`. You can use `valuePropName` to change bind value prop.\n\n", "```tsx | pure\n<Form.Item name=\"fieldA\" valuePropName=\"checked\">\n  <Switch />\n</Form.Item>\n```", vi ? "\n\n### `name` điền giá trị thế nào khi là một mảng?\n\n`name` sẽ điền giá trị theo thứ tự mảng. Khi trong đó có số và không có field liên quan trong form store, nó sẽ tự chuyển field thành mảng. Nếu muốn giữ nó là object, hãy dùng chuỗi như: `['1', 'name']`.\n\n### Vì sao có cảnh báo form khi dùng trong Modal?\n\n> Warning: Instance created by `useForm` is not connect to any Form element. Forget to pass `form` prop?\n\nTrước khi Modal mở, các phần tử con chưa tồn tại trong view. Bạn có thể đặt `forceRender` trên Modal để render trước các phần tử con.\n\n### Vì sao `defaultValue` của component không có tác dụng khi nằm trong Form.Item?\n\nCác component bên trong Form.Item có thuộc tính name sẽ chuyển sang chế độ được điều khiển, khiến `defaultValue` không còn hoạt động. Hãy thử dùng `initialValues` của Form để đặt giá trị mặc định.\n\n### Vì sao không gọi được `ref` của Form ở lần đầu?\n\n`ref` chỉ nhận instance đã mount. Vui lòng xem tài liệu chính thức của React: [https://react.dev/learn/manipulating-the-dom-with-refs#when-react-attaches-the-refs](https://react.dev/learn/manipulating-the-dom-with-refs#when-react-attaches-the-refs)\n\n### Vì sao `resetFields` mount lại component?\n\n`resetFields` sẽ mount lại component nằm dưới Field để dọn dẹp các side effect của component tuỳ chỉnh (như dữ liệu async, state được cache, v.v.). Đây là thiết kế có chủ đích.\n\n### Khác biệt giữa initialValues của Form và initialValue của Item?\n\nTrong hầu hết trường hợp, chúng tôi luôn khuyến nghị dùng `initialValues` của Form. Chỉ dùng `initialValue` của Item với các field động. Độ ưu tiên theo quy tắc:\n\n1. `initialValues` của Form có độ ưu tiên cao nhất\n2. `initialValue` của Field đứng thứ hai \\*. Không hoạt động khi nhiều Item cùng `name` đều đặt `initialValue`\n\n### Vì sao `getFieldsValue` không lấy được giá trị ở lần render đầu?\n\n`getFieldsValue` mặc định trả về dữ liệu field đã được thu thập, nhưng node Form.Item chưa sẵn sàng ở lần render đầu tiên. Bạn có thể lấy tất cả dữ liệu field bằng `getFieldsValue(true)`.\n\n### Vì sao một số component không phản hồi `setFieldsValue` với `undefined`?\n\nTrong React, `value` chuyển từ một giá trị nào đó sang `undefined` nghĩa là chuyển từ chế độ được điều khiển sang không được điều khiển. Do đó nó sẽ không đổi giá trị hiển thị nhưng thực tế đã sửa FormStore. Bạn có thể dùng HOC để xử lý:\n\n" : "\n\n### How does `name` fill value when it's an array?\n\n`name` will fill value by array order. When there exists number in it and no related field in form store, it will auto convert field to array. If you want to keep it as object, use string like: `['1', 'name']`.\n\n### Why is there a form warning when used in Modal?\n\n> Warning: Instance created by `useForm` is not connect to any Form element. Forget to pass `form` prop?\n\nBefore Modal opens, children elements do not exist in the view. You can set `forceRender` on Modal to pre-render its children.\n\n### Why is component `defaultValue` not working when inside Form.Item?\n\nComponents inside Form.Item with name property will turn into controlled mode, which makes `defaultValue` not work anymore. Please try `initialValues` of Form to set default value.\n\n### Why can not call `ref` of Form at first time?\n\n`ref` only receives the mounted instance. please ref React official doc: [https://react.dev/learn/manipulating-the-dom-with-refs#when-react-attaches-the-refs](https://react.dev/learn/manipulating-the-dom-with-refs#when-react-attaches-the-refs)\n\n### Why will `resetFields` re-mount component?\n\n`resetFields` will re-mount component under Field to clean up customize component side effects (like async data, cached state, etc.). It's by design.\n\n### Difference between Form initialValues and Item initialValue?\n\nIn most case, we always recommend to use Form `initialValues`. Use Item `initialValue` only with dynamic field usage. Priority follows the rules:\n\n1. Form `initialValues` is the first priority\n2. Field `initialValue` is secondary \\*. Does not work when multiple Item with same `name` setting the `initialValue`\n\n### Why can't `getFieldsValue` get value at first render?\n\n`getFieldsValue` returns collected field data by default, but the Form.Item node is not ready at the first render. You can get all field data by `getFieldsValue(true)`.\n\n### Why do some components not respond to `setFieldsValue` with `undefined`?\n\n`value` change from certain one to `undefined` in React means from controlled mode to uncontrolled mode. Thus it will not change display value but modified FormStore in fact. You can HOC to handle this:\n\n", "```jsx\nconst MyInput = ({\n  // Force use controlled mode\n  value = '',\n  ...rest\n}) => <input value={value} {...rest} />;\n\n<Form.Item name=\"my\">\n  <MyInput />\n</Form.Item>;\n```", vi ? "\n\n### Vì sao `onFieldsChange` chạy ba lần mỗi lần thay đổi khi field có `rules`?\n\nXác thực cũng là một phần của việc cập nhật giá trị. Nó trải qua các bước sau:\n\n1. Kích hoạt thay đổi giá trị\n2. Đang xác thực rule\n3. Đã xác thực rule\n\nỞ mỗi `onFieldsChange`, bạn sẽ nhận được `false` > `true` > `false` với `isFieldValidating`.\n\n### Vì sao Form.List không hỗ trợ `label` và cần ErrorList để hiện lỗi?\n\nForm.List dùng renderProps, nghĩa là cấu trúc bên trong linh hoạt. Do đó `label` và `error` không có vị trí tốt nhất. Nếu muốn dùng `label` của thư viện, bạn có thể bọc bằng Form.Item.\n\n### Vì sao `dependencies` của Form.Item không hoạt động với field của Form.List?\n\nĐường dẫn name của bạn cũng cần chứa `name` của Form.List:\n\n" : "\n\n### Why does `onFieldsChange` trigger three times on change when field sets `rules`?\n\nValidating is also part of the value updating. It passes through the following steps:\n\n1. Trigger value change\n2. Rule validating\n3. Rule validated\n\nIn each `onFieldsChange`, you will get `false` > `true` > `false` with `isFieldValidating`.\n\n### Why doesn't Form.List support `label` and need ErrorList to show errors?\n\nForm.List use renderProps which mean internal structure is flexible. Thus `label` and `error` can not have best place. If you want to use the library's `label`, you can wrap with Form.Item instead.\n\n### Why can't Form.Item `dependencies` work on Form.List field?\n\nYour name path should also contain Form.List `name`:\n\n", "```tsx\n<Form.List name=\"users\">\n  {(fields) =>\n    fields.map((field) => (\n      <React.Fragment key={field.key}>\n        <Form.Item name={[field.name, 'name']} {...someRest1} />\n        <Form.Item name={[field.name, 'age']} {...someRest1} />\n      </React.Fragment>\n    ))\n  }\n</Form.List>\n```", vi ? "\n\ndependencies nên là `['users', 0, 'name']`\n\n### Vì sao `normalize` không hỗ trợ async?\n\nReact không thể tương tác đúng với các component được điều khiển khi giá trị cập nhật bất đồng bộ. Khi người dùng kích hoạt `onChange`, component sẽ không phản hồi vì việc cập nhật `value` là async. Nếu muốn kích hoạt cập nhật giá trị bất đồng bộ, bạn nên dùng một component tuỳ chỉnh để xử lý state giá trị bên trong và truyền việc điều khiển giá trị đồng bộ cho Form.\n\n### `scrollToFirstError` và `scrollToField` không hoạt động?\n\n1. dùng control form tuỳ chỉnh\n\nThao tác cuộn sẽ ưu tiên dùng phần tử ref được các phần tử control form forward. Do đó, khi cân nhắc để component tuỳ chỉnh hỗ trợ cuộn khi xác thực, hãy ưu tiên forward nó đến các phần tử control form.\n\n`scrollToFirstError` và `scrollToField` phụ thuộc vào thuộc tính `id` được truyền cho các control form. Hãy đảm bảo nó không bị bỏ qua trong control form tuỳ chỉnh của bạn.\n\n2. nhiều form trên cùng một trang\n\nNếu có nhiều form trên trang và có các mục form trùng `name`, thao tác cuộn của form có thể tìm thấy mục form cùng tên ở form khác. Bạn cần đặt `name` khác nhau cho component `Form` để phân biệt.\n\n### Tiếp theo, vì sao không dùng `ref` để gắn element?\n\nForm không thể lấy DOM node thực khi component tuỳ chỉnh không hỗ trợ `ref`. Sẽ có cảnh báo trong React Strict Mode nếu bọc bằng Class Component và gọi `findDOMNode`. Vì vậy chúng tôi dùng `id` để định vị phần tử.\n\n### `setFieldsValue` không kích hoạt `onFieldsChange` hay `onValuesChange`?\n\nĐây là thiết kế có chủ đích. Chỉ tương tác của người dùng mới kích hoạt sự kiện thay đổi. Thiết kế này nhằm tránh việc gọi `setFieldsValue` trong các sự kiện thay đổi, có thể gây vòng lặp vô hạn.\n\n### Vì sao `dependencies` không phản hồi khi `setFieldsValue` cập nhật?\n\n`dependencies` chủ yếu dùng cho liên kết xác thực giữa các field. Khi một field upstream được cập nhật bởi tương tác của người dùng, field phụ thuộc sẽ được cập nhật và xác thực lại. Nếu bạn cần render nội dung bổ sung hoặc chuyển đổi lựa chọn field dựa trên giá trị được cập nhật bởi `setFieldsValue`, hãy dùng `shouldUpdate` hoặc `useWatch` thay thế.\n\n### Vì sao Form.Item không cập nhật giá trị khi children lồng nhau?\n\nForm.Item sẽ inject `value` và `onChange` vào children khi render. Khi component field của bạn bị bọc, props sẽ không được truyền đến đúng node. Đoạn code sau sẽ không hoạt động như mong đợi:\n\n" : "\n\ndependencies should be `['users', 0, 'name']`\n\n### Why doesn't `normalize` support async?\n\nReact cannot get correct interaction of controlled components with async value updates. When a user triggers `onChange`, the component will not respond since the `value` update is async. If you want to trigger value updates asynchronously, you should use a custom component to handle the value state internally and pass synchronous value control to the Form instead.\n\n### `scrollToFirstError` and `scrollToField` not working?\n\n1. use custom form control\n\nThe sliding operation will prioritize using the ref element forwarded by the form control elements. Therefore, when considering custom components to support verification scrolling, please consider forwarding it to the form control elements first.\n\n`scrollToFirstError` and `scrollToField` depend on the `id` attribute passed to form controls. Make sure that it hasn't been ignored in your custom form control.\n\n2. multiple forms on same page\n\nIf there are multiple forms on the page, and there are duplicate same `name` form item, the form scroll probably may find the form item with the same name in another form. You need to set a different `name` for the `Form` component to distinguish it.\n\n### Continue, why not use `ref` to bind element?\n\nForm can not get real DOM node when customize component not support `ref`. It will get warning in React Strict Mode if wrap with Class Component and call `findDOMNode`. So we use `id` to locate element.\n\n### `setFieldsValue` do not trigger `onFieldsChange` or `onValuesChange`?\n\nIt's by design. Only user interaction can trigger the change event. This design aims to avoid calling `setFieldsValue` in change events, which may cause infinite loops.\n\n### Why can't `dependencies` respond to `setFieldsValue` updates?\n\n`dependencies` is mainly used for validation linkage between fields. When an upstream field is updated by user interaction, the dependent field will be updated and validated again. If you need to render additional content or switch field options based on values updated by `setFieldsValue`, use `shouldUpdate` or `useWatch` instead.\n\n### Why Form.Item not update value when children is nest?\n\nForm.Item will inject `value` and `onChange` to children when render. Once your field component is wrapped, props will not pass to the correct node. Follow code will not work as expect:\n\n", "```jsx\n<Form.Item name=\"input\">\n  <div>\n    <h3>I am a wrapped Input</h3>\n    <Input />\n  </div>\n</Form.Item>\n```", vi ? "\n\nBạn có thể dùng HOC để giải quyết vấn đề này, đừng quên truyền props cho component control form:\n\n" : "\n\nYou can use HOC to solve this problem, don't forget passing props to form control component:\n\n", "```jsx\nconst MyInput = (props) => (\n  <div>\n    <h3>I am a wrapped Input</h3>\n    <Input {...props} />\n  </div>\n);\n\n<Form.Item name=\"input\">\n  <MyInput />\n</Form.Item>;\n```", vi ? "\n\n### Vì sao bấm vào label trong form lại đổi trạng thái component?\n\nLabel của Form dùng phần tử [HTML label](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label) để bọc các control form, khi bấm vào sẽ focus vào control tương ứng. Đây là hành vi gốc của phần tử label, được thiết kế để cải thiện khả năng truy cập và trải nghiệm người dùng. Mẫu tương tác chuẩn này giúp người dùng tương tác với các control form dễ dàng hơn. Nếu cần tắt hành vi này, bạn có thể dùng `htmlFor={null}`, dù nhìn chung không khuyến nghị.\n\n" : "\n\n### Why does clicking the label in the form change the component state?\n\nForm label use [HTML label](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label) elements to wrap form controls, which focuses the corresponding control when clicked. This is the native behavior of label elements, designed to improve accessibility and user experience. This standard interaction pattern makes it easier for users to interact with form controls. If you need to disable this behavior, you can use `htmlFor={null}`, though it's generally not recommended.\n\n", "```diff\n- <Form.Item name=\"switch\" label=\"Switch\">\n+ <Form.Item name=\"switch\" label=\"Switch\" htmlFor={null}>\n    <Switch />\n  </Form.Item>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Form",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Component form hiệu năng cao với quản lý miền dữ liệu. Bao gồm nhập dữ liệu, xác thực và các style tương ứng." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic Usage */
export const BasicUsage: Story = {
  name: "Basic Usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Điều khiển dữ liệu Form cơ bản. Bao gồm bố cục, giá trị ban đầu, xác thực và submit." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    await step('Submitting empty shows the required errors', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
      await waitFor(() => expect(canvas.getByText('Please input your username!')).toBeVisible())
      await waitFor(() => expect(canvas.getByText('Please input your password!')).toBeVisible())
    })
    await step('Filling the fields clears them', async () => {
      await userEvent.type(canvas.getByLabelText('Username'), 'fabi')
      await userEvent.type(canvas.getByLabelText('Password'), 'secret')
      await waitFor(() => expect(canvas.queryByText('Please input your username!')).toBeNull())
    })
  },
}

/** Form methods */
export const FormMethods: Story = {
  name: "Form methods",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Gọi các phương thức của form bằng `Form.useForm`.\n\n> Lưu ý `useForm` là một [React Hooks](https://react.dev/reference/react/hooks) chỉ hoạt động trong function component. Bạn cũng có thể dùng `ref` để lấy form instance trong class component:" },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Form Layout */
export const FormLayout: Story = {
  name: "Form Layout",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Form có ba kiểu bố cục: `horizontal`, `vertical`, `inline`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Form mix layout */
export const FormMixLayout: Story = {
  name: "Form mix layout",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Định nghĩa `layout` riêng trên `Form.Item` để có nhiều bố cục trong cùng một form." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Form disabled */
export const FormDisabled: Story = {
  name: "Form disabled",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Đặt component về trạng thái vô hiệu hoá, chỉ áp dụng cho các component của thư viện." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Form variants */
export const FormVariants: Story = {
  name: "Form variants",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Thay đổi variant của tất cả component trong form, các lựa chọn gồm: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Required style */
export const RequiredStyle: Story = {
  name: "Required style",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Chuyển đổi style bắt buộc hoặc tuỳ chọn bằng `requiredMark`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Form size */
export const FormSize: Story = {
  name: "Form size",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Đặt kích thước component, chỉ áp dụng cho các component của thư viện." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** label can wrap */
export const LabelCanWrap: Story = {
  name: "label can wrap",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bật `labelWrap` để label tự xuống dòng khi văn bản dài." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** No block rule */
export const NoBlockRule: Story = {
  name: "No block rule",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "`rule` có `warningOnly` sẽ không chặn việc submit form." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Watch Hooks */
export const WatchHooks: Story = {
  name: "Watch Hooks",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "`useWatch` giúp theo dõi thay đổi của field và chỉ render lại khi giá trị thay đổi. [Tham chiếu API](#formusewatch)." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Validate Trigger */
export const ValidateTrigger: Story = {
  name: "Validate Trigger",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Với kịch bản xác thực bất đồng bộ, tần suất xác thực cao sẽ gây áp lực lên backend. Bạn có thể thay đổi thời điểm xác thực qua `validateTrigger`, thay đổi tần suất xác thực qua `validateDebounce`, hoặc đặt cơ chế ngắt sớm (short circuit) khi xác thực qua `validateFirst`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Validate Only */
export const ValidateOnly: Story = {
  name: "Validate Only",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Điều chỉnh động trạng thái `disabled` của nút submit bằng `validateOnly` của `validateFields`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Path Prefix */
export const PathPrefix: Story = {
  name: "Path Prefix",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Trong một số tình huống, bạn có thể muốn đặt tiền tố nhất quán cho một số field. Có thể đạt hiệu quả này bằng HOC." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Dynamic Form Item */
export const DynamicFormItem: Story = {
  name: "Dynamic Form Item",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Thêm hoặc xoá các mục form một cách động. Hàm `add` hỗ trợ cấu hình giá trị ban đầu." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Dynamic Form nest Items */
export const DynamicFormNestItems: Story = {
  name: "Dynamic Form nest Items",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Field động lồng nhau cần kế thừa `field`. Truyền `field.name` cho mục lồng nhau." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** Drag sorting */
export const DragSorting: Story = {
  name: "Drag sorting",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Kết hợp [dnd-kit](https://github.com/clauderic/dnd-kit) với thao tác `move` do `Form.List` cung cấp để kéo thả sắp xếp các mục form động. `key` ổn định của mỗi field được dùng làm định danh kéo, và `move(from, to)` được gọi khi kết thúc kéo để sắp xếp lại các mục trong khi vẫn giữ giá trị form đồng bộ." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}

/** Complex Dynamic Form Item */
export const ComplexDynamicFormItem: Story = {
  name: "Complex Dynamic Form Item",
  render: () => <Demo17 />,
  parameters: {
    docs: {
      description: { story: "Các kịch bản dùng nhiều Form.List lồng nhau." },
      source: { code: Demo17Source, language: 'tsx' },
    },
  },
}

/** Nest */
export const Nest: Story = {
  name: "Nest",
  render: () => <Demo18 />,
  parameters: {
    docs: {
      description: { story: "Prop `name` hỗ trợ cấu trúc dữ liệu lồng nhau. Tuỳ chỉnh mẫu thông báo xác thực bằng `validateMessages` hoặc `message`." },
      source: { code: Demo18Source, language: 'tsx' },
    },
  },
}

/** complex form control */
export const ComplexFormControl: Story = {
  name: "complex form control",
  render: () => <Demo19 />,
  parameters: {
    docs: {
      description: { story: "Demo này cho thấy cách dùng `Form.Item` với nhiều control. `<Form.Item name=\"field\" />` chỉ bind control (Input/Select) là con duy nhất của nó. Hãy hình dung trường hợp sau: bạn thêm một đoạn văn bản mô tả sau Input, khi đó bạn phải bọc Input bằng một `<Form.Item name=\"field\">` bổ sung. Thuộc tính `style` của `Form.Item` có thể hữu ích để chỉnh bố cục mục form lồng nhau, hoặc dùng `<Form.Item noStyle />` để biến nó thành một component thuần chỉ bind form.\n\n```diff\n- <Form.Item label=\"Field\" name=\"field\">\n-   <Input />\n- </Form.Item>\n+ <Form.Item label=\"Field\" htmlFor=\"field\">\n+   <Form.Item name=\"field\" noStyle><Input id=\"field\" /></Form.Item>\n+   {/* The nested item binds the input. */}\n+   <span>description</span>\n+ </Form.Item>\n```\n\nKhi `Form.Item` bên ngoài có label nhưng không có `name`, nó không thể suy ra ID của control lồng bên trong. Nếu label mô tả một control duy nhất, hãy đặt `htmlFor` trên mục bên ngoài và cùng `id` đó trên control lồng bên trong để giữ hành vi focus khi click label và liên kết với trình đọc màn hình.\n\nDemo này cho thấy ba cách dùng điển hình:\n\n- `Username`: phần tử bổ sung sau control, dùng `<Form.Item name=\"field\" noStyle />` bên trong `Form.Item` để bind Input.\n- `Address`: hai control trên cùng một dòng, dùng hai `<Form.Item name=\"field\" noStyle />` để bind từng control.\n- `BirthDate`: hai control trên cùng một dòng với thông báo lỗi độc lập, dùng hai `<Form.Item name=\"field\" noStyle />` để bind từng control, làm bố cục inline bằng cách tuỳ chỉnh thuộc tính `style`.\n\n> Lưu ý, trong trường hợp này, Form.Item có label không được còn thuộc tính `name` nào nữa.\n\nXem demo `Customized Form Controls` bên dưới để biết cách dùng nâng cao hơn." },
      source: { code: Demo19Source, language: 'tsx' },
    },
  },
}

/** Customized Form Controls */
export const CustomizedFormControls: Story = {
  name: "Customized Form Controls",
  render: () => <Demo20 />,
  parameters: {
    docs: {
      description: { story: "Các control tuỳ chỉnh hoặc của bên thứ ba cũng có thể dùng trong Form. Control phải tuân theo các quy ước sau:\n\n> - Có thuộc tính được điều khiển `value` hoặc tên khác bằng giá trị của [`valuePropName`](#formitem).\n> - Có sự kiện `onChange` hoặc một sự kiện có tên bằng giá trị của [`trigger`](#formitem).\n> - Forward ref hoặc truyền thuộc tính id vào dom để hỗ trợ phương thức `scrollToField`." },
      source: { code: Demo20Source, language: 'tsx' },
    },
  },
}

/** Store Form Data into Upper Component */
export const StoreFormDataIntoUpperComponent: Story = {
  name: "Store Form Data into Upper Component",
  render: () => <Demo21 />,
  parameters: {
    docs: {
      description: { story: "Chúng ta có thể lưu dữ liệu form vào component cấp trên hoặc [Redux](https://github.com/reactjs/redux) hoặc dva bằng cách dùng `onFieldsChange` và `fields`.\n\n`onFieldsChange` trả về một `FieldData[]` phẳng. Khi một field dùng đường dẫn tên dạng mảng, `FieldData.name` giữ nguyên đường dẫn đó thay vì chuyển thành object lồng nhau, giúp dễ xử lý từng mục field trong state bên ngoài hơn.\n\n**Lưu ý:** Lưu dữ liệu form ở cấp toàn cục [không phải là một thực hành tốt](https://github.com/reduxjs/redux/issues/1287#issuecomment-175351978). Bạn nên tránh làm vậy nếu không cần thiết." },
      source: { code: Demo21Source, language: 'tsx' },
    },
  },
}

/** Control between forms */
export const ControlBetweenForms: Story = {
  name: "Control between forms",
  render: () => <Demo22 />,
  parameters: {
    docs: {
      description: { story: "Dùng `Form.Provider` để xử lý dữ liệu giữa các form. Trong trường hợp này, nút submit nằm trong Modal, bên ngoài Form. Bạn có thể dùng `form.submit` để submit form. Ngoài ra, chúng tôi khuyến nghị dùng `<Button htmlType=\"submit\" />` gốc để submit form." },
      source: { code: Demo22Source, language: 'tsx' },
    },
  },
}

/** Inline Login Form */
export const InlineLoginForm: Story = {
  name: "Inline Login Form",
  render: () => <Demo23 />,
  parameters: {
    docs: {
      description: { story: "Form đăng nhập inline thường dùng trong thanh điều hướng." },
      source: { code: Demo23Source, language: 'tsx' },
    },
  },
}

/** Login Form */
export const LoginForm: Story = {
  name: "Login Form",
  render: () => <Demo24 />,
  parameters: {
    docs: {
      description: { story: "Form đăng nhập thông thường, có thể chứa nhiều phần tử hơn." },
      source: { code: Demo24Source, language: 'tsx' },
    },
  },
}

/** Registration */
export const Registration: Story = {
  name: "Registration",
  render: () => <Demo25 />,
  parameters: {
    docs: {
      description: { story: "Điền vào form này để tạo tài khoản mới cho bạn." },
      source: { code: Demo25Source, language: 'tsx' },
    },
  },
}

/** Advanced search */
export const AdvancedSearch: Story = {
  name: "Advanced search",
  render: () => <Demo26 />,
  parameters: {
    docs: {
      description: { story: "Bố cục ba cột thường dùng cho tìm kiếm nâng cao trên bảng dữ liệu.\n\nVì độ rộng của label không cố định, bạn có thể cần điều chỉnh bằng cách tuỳ chỉnh style của nó." },
      source: { code: Demo26Source, language: 'tsx' },
    },
  },
}

/** Form in Modal to Create */
export const FormInModalToCreate: Story = {
  name: "Form in Modal to Create",
  render: () => <Demo27 />,
  parameters: {
    docs: {
      description: { story: "Khi người dùng truy cập một trang có danh sách các mục và muốn tạo mục mới. Trang có thể bật lên một form trong Modal, để người dùng điền form và tạo mục." },
      source: { code: Demo27Source, language: 'tsx' },
    },
  },
}

/** Time-related Controls */
export const TimeRelatedControls: Story = {
  name: "Time-related Controls",
  render: () => <Demo28 />,
  parameters: {
    docs: {
      description: { story: "`value` của các component liên quan đến thời gian là một object `dayjs`, cần được xử lý trước khi gửi lên server." },
      source: { code: Demo28Source, language: 'tsx' },
    },
  },
}

/** Handle Form Data Manually */
export const HandleFormDataManually: Story = {
  name: "Handle Form Data Manually",
  render: () => <Demo29 />,
  parameters: {
    docs: {
      description: { story: "`Form` sẽ tự động thu thập và xác thực dữ liệu form. Nhưng nếu bạn không cần tính năng này hoặc hành vi mặc định không đáp ứng nghiệp vụ của bạn, bạn có thể tự xử lý dữ liệu form." },
      source: { code: Demo29Source, language: 'tsx' },
    },
  },
}

/** Customized Validation */
export const CustomizedValidation: Story = {
  name: "Customized Validation",
  render: () => <Demo30 />,
  parameters: {
    docs: {
      description: { story: "Chúng tôi cung cấp các thuộc tính như `validateStatus` `help` `hasFeedback` để tuỳ chỉnh trạng thái và thông báo xác thực của riêng bạn, mà không cần dùng Form.\n\n1. `validateStatus`: trạng thái xác thực của các component form, có thể là 'success', 'warning', 'error', 'validating'.\n2. `hasFeedback`: hiển thị icon phản hồi của control nhập liệu\n3. `help`: hiển thị thông báo xác thực." },
      source: { code: Demo30Source, language: 'tsx' },
    },
  },
}

/** Dynamic Rules */
export const DynamicRules: Story = {
  name: "Dynamic Rules",
  render: () => <Demo31 />,
  parameters: {
    docs: {
      description: { story: "Thực hiện các quy tắc kiểm tra khác nhau tuỳ theo từng tình huống." },
      source: { code: Demo31Source, language: 'tsx' },
    },
  },
}

/** Dependencies */
export const Dependencies: Story = {
  name: "Dependencies",
  render: () => <Demo32 />,
  parameters: {
    docs: {
      description: { story: "Form.Item có thể đặt field liên quan thông qua thuộc tính `dependencies`. Khi giá trị của field liên quan thay đổi, việc xác thực và cập nhật sẽ được kích hoạt." },
      source: { code: Demo32Source, language: 'tsx' },
    },
  },
}

/** getValueProps + normalize */
export const GetValuePropsNormalize: Story = {
  name: "getValueProps + normalize",
  render: () => <Demo33 />,
  parameters: {
    docs: {
      description: { story: "Bằng cách kết hợp `getValueProps` và `normalize`, có thể chuyển đổi định dạng của `value`, ví dụ chuyển timestamp thành object `dayjs` rồi truyền cho `DatePicker`." },
      source: { code: Demo33Source, language: 'tsx' },
    },
  },
}

/** Slide to error field */
export const SlideToErrorField: Story = {
  name: "Slide to error field",
  render: () => <Demo34 />,
  parameters: {
    docs: {
      description: { story: "Khi xác thực thất bại hoặc cuộn thủ công đến field lỗi." },
      source: { code: Demo34Source, language: 'tsx' },
    },
  },
}

/** Other Form Controls */
export const OtherFormControls: Story = {
  name: "Other Form Controls",
  render: () => <Demo35 />,
  parameters: {
    docs: {
      description: { story: "Minh hoạ cấu hình xác thực cho các control form không xuất hiện trong các demo ở trên." },
      source: { code: Demo35Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo36 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Form bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo36Source, language: 'tsx' },
    },
  },
}
