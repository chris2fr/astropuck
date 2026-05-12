export default function Renderer({ data }: any) {
  return (
    <>
      {data.content?.map((block: any, i: number) => {
        if (block.type === "hero") {
          return <h1 id={block.props.id} key={i}>{block.props.headline}</h1>;
        }

        return null;
      })}
    </>
  );
}