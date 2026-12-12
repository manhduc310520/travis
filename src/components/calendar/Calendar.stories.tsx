// Docs page and examples: calendar. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Calendar } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/notice-calendar"
import Demo1Source from "./demo/notice-calendar.tsx?raw"
import Demo2 from "./demo/event-range"
import Demo2Source from "./demo/event-range.tsx?raw"
import Demo3 from "./demo/card"
import Demo3Source from "./demo/card.tsx?raw"
import Demo4 from "./demo/select"
import Demo4Source from "./demo/select.tsx?raw"
import Demo5 from "./demo/week"
import Demo5Source from "./demo/week.tsx?raw"
import Demo6 from "./demo/customize-header"
import Demo6Source from "./demo/customize-header.tsx?raw"
import Demo7 from "./demo/style-class"
import Demo7Source from "./demo/style-class.tsx?raw"
import Demo8 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"cellRender":{"description":"Tuỳ chỉnh nội dung ô"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"fullCellRender":{"description":"Tuỳ chỉnh nội dung ô"},"defaultValue":{"description":"Ngày được chọn mặc định"},"disabledDate":{"description":"Hàm chỉ định các ngày không thể chọn, `currentDate` là cùng một đối tượng dayjs với prop `value` nên bạn không được thay đổi trực tiếp"},"fullscreen":{"description":"Có hiển thị toàn màn hình hay không"},"showWeek":{"description":"Có hiển thị số tuần hay không"},"styles":{"description":"Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"headerRender":{"description":"Render header tuỳ chỉnh trong panel"},"locale":{"description":"Locale của lịch"},"mode":{"description":"Chế độ hiển thị của lịch"},"validRange":{"description":"Đặt khoảng hợp lệ"},"value":{"description":"Ngày đang được chọn"},"onChange":{"description":"Hàm callback khi ngày thay đổi"},"onPanelChange":{"description":"Hàm callback khi panel thay đổi"},"onSelect":{"description":"Hàm callback khi một ngày được chọn, bao gồm thông tin nguồn"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Một container hiển thị dữ liệu dưới dạng lịch." : "A container that displays data in calendar form."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi dữ liệu có dạng ngày tháng, ví dụ lịch trình, thời khoá biểu, lịch giá, lịch âm. Component này cũng hỗ trợ chuyển đổi Năm/Tháng.\n\n## Ví dụ" : "## When To Use\n\nWhen data is in the form of dates, such as schedules, timetables, prices calendar, lunar calendar. This component also supports Year/Month switch.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="calendar-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Component lịch cơ bản với chuyển đổi Năm/Tháng." : "A basic calendar component with Year/Month switch."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="calendar-demo-notice-calendar" title="Notice Calendar" of={NoticeCalendar} code={Demo1Source}>
        <DocMarkdown>{vi ? "Có thể render component này bằng `dateCellRender` và `monthCellRender` với dữ liệu bạn cần." : "This component can be rendered by using `dateCellRender` and `monthCellRender` with the data you need."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="calendar-demo-event-range" title="Event Range" of={EventRange} code={Demo2Source}>
        <DocMarkdown>{vi ? "Render các khoảng sự kiện trải dài qua nhiều ngày bằng `cellRender`. Ví dụ tính xem mỗi ngày là đầu, giữa, cuối hay sự kiện trong một ngày, rồi vẽ các thanh khoảng gọn nhẹ." : "Render event ranges across days with `cellRender`. The example calculates whether each date is the start, middle, end, or a single-day event and draws compact range bars."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>clsx</code>, <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="calendar-demo-card" title="Card" of={Card} code={Demo3Source}>
        <DocMarkdown>{vi ? "Lồng trong một phần tử container để render trong không gian hạn chế." : "Nested inside a container element for rendering in limited space."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="calendar-demo-select" title="Selectable Calendar" of={SelectableCalendar} code={Demo4Source}>
        <DocMarkdown>{vi ? "Component lịch cơ bản với chuyển đổi Năm/Tháng." : "A basic calendar component with Year/Month switch."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="calendar-demo-week" title="Show Week" of={ShowWeek} code={Demo5Source}>
        <DocMarkdown>{vi ? "Hiển thị số tuần trong lịch toàn màn hình bằng cách đặt prop `showWeek` là `true`." : "Show week number in fullscreen calendar by setting `showWeek` prop to `true`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="calendar-demo-customize-header" title="Customize Header" of={CustomizeHeader} code={Demo6Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh nội dung header của Calendar." : "Customize Calendar header content."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="calendar-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Calendar bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Calendar by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n**Lưu ý:** Một phần locale của Calendar được đọc từ `value`. Vì vậy hãy đặt locale của `dayjs` cho đúng.\n\n" : "## API\n\n**Note:** Part of the Calendar's locale is read from `value`. So, please set the locale of `dayjs` correctly.\n\n", "```jsx\n// The default locale is en-US, if you want to use other locale, just set locale in entry file globally.\n// import dayjs from 'dayjs';\n// import 'dayjs/locale/zh-cn';\n// dayjs.locale('zh-cn');\n\n<Calendar cellRender={cellRender} onPanelChange={onPanelChange} onSelect={onSelect} />\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| cellRender | Tuỳ chỉnh nội dung ô | function(current: dayjs, info: { prefixCls: string, originNode: React.ReactElement, today: dayjs, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| fullCellRender | Tuỳ chỉnh nội dung ô | function(current: dayjs, info: { prefixCls: string, originNode: React.ReactElement, today: dayjs, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| defaultValue | Ngày được chọn mặc định | [dayjs](https://day.js.org/) | - | × |\n| disabledDate | Hàm chỉ định các ngày không thể chọn, `currentDate` là cùng một đối tượng dayjs với prop `value` nên bạn không được thay đổi trực tiếp | (currentDate: Dayjs) => boolean | - | × |\n| fullscreen | Có hiển thị toàn màn hình hay không | boolean | true | × |\n| showWeek | Có hiển thị số tuần hay không | boolean | false | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| headerRender | Render header tuỳ chỉnh trong panel | function(object:{value: Dayjs, type: 'year' \\| 'month', onChange: f(), onTypeChange: f()}) | - | × |\n| locale | Locale của lịch | object | (default) | × |\n| mode | Chế độ hiển thị của lịch | `month` \\| `year` | `month` | × |\n| validRange | Đặt khoảng hợp lệ | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| value | Ngày đang được chọn | [dayjs](https://day.js.org/) | - | × |\n| onChange | Hàm callback khi ngày thay đổi | function(date: Dayjs) | - | × |\n| onPanelChange | Hàm callback khi panel thay đổi | function(date: Dayjs, mode: string) | - | × |\n| onSelect | Hàm callback khi một ngày được chọn, bao gồm thông tin nguồn | function(date: Dayjs, info: { source: 'year' \\| 'month' \\| 'date' \\| 'customize' }) | - | × |\n\n## Semantic DOM" : "\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| cellRender | Customize cell content | function(current: dayjs, info: { prefixCls: string, originNode: React.ReactElement, today: dayjs, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| fullCellRender | Customize cell content | function(current: dayjs, info: { prefixCls: string, originNode: React.ReactElement, today: dayjs, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| defaultValue | The date selected by default | [dayjs](https://day.js.org/) | - | × |\n| disabledDate | Function that specifies the dates that cannot be selected, `currentDate` is same dayjs object as `value` prop which you shouldn't mutate it | (currentDate: Dayjs) => boolean | - | × |\n| fullscreen | Whether to display in full-screen | boolean | true | × |\n| showWeek | Whether to display week number | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| headerRender | Render custom header in panel | function(object:{value: Dayjs, type: 'year' \\| 'month', onChange: f(), onTypeChange: f()}) | - | × |\n| locale | The calendar's locale | object | (default) | × |\n| mode | The display mode of the calendar | `month` \\| `year` | `month` | × |\n| validRange | To set valid range | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| value | The current selected date | [dayjs](https://day.js.org/) | - | × |\n| onChange | Callback for when date changes | function(date: Dayjs) | - | × |\n| onPanelChange | Callback for when panel changes | function(date: Dayjs, mode: string) | - | × |\n| onSelect | Callback for when a date is selected, include source info | function(date: Dayjs, info: { source: 'year' \\| 'month' \\| 'date' \\| 'customize' }) | - | × |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo8 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Calendar" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Làm sao đặt locale cho các component liên quan đến ngày tháng?\n\nXem Cách đặt locale cho các component ngày tháng\n\n### Làm sao lấy ngày từ thao tác nhấn trên panel?\n\n`onSelect` cung cấp `info.source` để hỗ trợ việc này:\n\n" : "## FAQ\n\n### How to set locale for date-related components?\n\nSee How to set locale for date-related components\n\n### How to get date from panel click?\n\n`onSelect` provide `info.source` to help on this:\n\n", "```tsx\n<Calendar\n  onSelect={(date, { source }) => {\n    if (source === 'date') {\n      console.log('Panel Select:', source);\n    }\n  }}\n/>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Calendar",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Một container hiển thị dữ liệu dưới dạng lịch." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"fullscreen":false},
  argTypes: {"cellRender":{"description":"Customize cell content","table":{"type":{"summary":"function(current: dayjs, info: { prefixCls: string, originNode: React.ReactElement, today: dayjs, range?: 'start' | 'end', type: PanelMode, locale?: Locale, subType?: 'hour' | 'minute' | 'second' | 'meridiem' }) => React.ReactNode"}},"control":false},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"fullCellRender":{"description":"Customize cell content","table":{"type":{"summary":"function(current: dayjs, info: { prefixCls: string, originNode: React.ReactElement, today: dayjs, range?: 'start' | 'end', type: PanelMode, locale?: Locale, subType?: 'hour' | 'minute' | 'second' | 'meridiem' }) => React.ReactNode"}},"control":false},"defaultValue":{"description":"The date selected by default","table":{"type":{"summary":"dayjs"}},"control":false},"disabledDate":{"description":"Function that specifies the dates that cannot be selected, `currentDate` is same dayjs object as `value` prop which you shouldn't mutate it","table":{"type":{"summary":"(currentDate: Dayjs) => boolean"}},"control":false},"fullscreen":{"description":"Whether to display in full-screen","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"showWeek":{"description":"Whether to display week number","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"headerRender":{"description":"Render custom header in panel","table":{"type":{"summary":"function(object:{value: Dayjs, type: 'year' | 'month', onChange: f(), onTypeChange: f()})"}},"control":false},"locale":{"description":"The calendar's locale","table":{"type":{"summary":"object"},"defaultValue":{"summary":"(default)"}},"control":{"type":"object"}},"mode":{"description":"The display mode of the calendar","table":{"type":{"summary":"month | year"},"defaultValue":{"summary":"month"}},"control":{"type":"select"},"options":["month","year"]},"validRange":{"description":"To set valid range","table":{"type":{"summary":"[dayjs, dayjs]"}},"control":false},"value":{"description":"The current selected date","table":{"type":{"summary":"dayjs"}},"control":false},"onChange":{"description":"Callback for when date changes","table":{"type":{"summary":"function(date: Dayjs)"}},"action":"onChange"},"onPanelChange":{"description":"Callback for when panel changes","table":{"type":{"summary":"function(date: Dayjs, mode: string)"}},"action":"onPanelChange"},"onSelect":{"description":"Callback for when a date is selected, include source info","table":{"type":{"summary":"function(date: Dayjs, info: { source: 'year' | 'month' | 'date' | 'customize' })"}},"action":"onSelect"}},
  render: (args) => <Calendar {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Calendar, 'Calendar']]).get(el.type) ?? 'Component'),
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
      description: { story: "Component lịch cơ bản với chuyển đổi Năm/Tháng." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Notice Calendar */
export const NoticeCalendar: Story = {
  name: "Notice Calendar",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Có thể render component này bằng `dateCellRender` và `monthCellRender` với dữ liệu bạn cần." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Event Range */
export const EventRange: Story = {
  name: "Event Range",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Render các khoảng sự kiện trải dài qua nhiều ngày bằng `cellRender`. Ví dụ tính xem mỗi ngày là đầu, giữa, cuối hay sự kiện trong một ngày, rồi vẽ các thanh khoảng gọn nhẹ." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Card */
export const Card: Story = {
  name: "Card",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Lồng trong một phần tử container để render trong không gian hạn chế." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Selectable Calendar */
export const SelectableCalendar: Story = {
  name: "Selectable Calendar",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Component lịch cơ bản với chuyển đổi Năm/Tháng." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Show Week */
export const ShowWeek: Story = {
  name: "Show Week",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị số tuần trong lịch toàn màn hình bằng cách đặt prop `showWeek` là `true`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Customize Header */
export const CustomizeHeader: Story = {
  name: "Customize Header",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh nội dung header của Calendar." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Calendar bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}
