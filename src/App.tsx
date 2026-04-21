function TaggedBox() {
  return (
    <div
      style={{
        padding: 16,
        borderRadius: 12,
        background: '#f6ffed',
        border: '1px solid #b7eb8f',
      }}
    >
      这个组件在 DOM 中会自动带上 data-dyad-id 和 data-dyad-name。
    </div>
  )
}

export default function App() {
  return (
    <main style={{ maxWidth: 760, margin: '40px auto', font: '16px/1.6 sans-serif' }}>
      <h1>@dyad-sh/react-vite-component-tagger</h1>
      <p>
        打开 Elements 面板，定位下面这个组件的宿主节点，可以看到
        <code> data-dyad-id="src/App.tsx:line:column" </code>
        这种格式。
      </p>
      <TaggedBox />
    </main>
  )
}
