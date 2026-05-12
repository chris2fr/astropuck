import { Puck, type Config } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

type Components = {
  hero: {
    headline: string;
  };
};

const config: Config<Components> = {
  components: {
    hero: {
      fields: {
        headline: {
          type: "text",
        },
      },

      render: ({ headline }) => {
        return <h1>{headline}</h1>;
      },
    },
  },
};

export const prerender = false;


export default function PuckEditor() {
  return (
    <Puck
      config={config}
      data={{ content: [] }}
      onPublish={async (data) => {
        await fetch("/api/save", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
      }}
    />
  );
}