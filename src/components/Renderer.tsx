import AsciiDoctorFactory from "@asciidoctor/core";

const asciidoctor = AsciiDoctorFactory();

function renderAsciiDoc(value: string): string {
  try {
    const result = asciidoctor.convert(value || "", {
      safe: "safe",
      doctype: "article",
    });
    return typeof result === "string" ? result : String(result);
  } catch (error) {
    console.error("AsciiDoc conversion failed", error);
    return "<pre>Invalid AsciiDoc</pre>";
  }
}

export default function Renderer({ data }: any) {
  return (
    <>
      {data.content?.map((block: any, i: number) => {
        if (block.type === "hero") {
          return (
            <div id={block.props.id} key={i}>
              <h1>{block.props.headline}</h1>
              {block.props.lead && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: renderAsciiDoc(block.props.lead),
                  }}
                />
              )}
            </div>
          );
        }

        return null;
      })}
    </>
  );
}