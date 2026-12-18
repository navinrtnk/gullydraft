type PagePreviewProps = {
  title: string
  description: string
}

export default function PagePreview({
  title,
  description,
}: PagePreviewProps) {
  return (
    <section className="preview">
      <p className="status">Preseason</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  )
}
