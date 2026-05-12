import { useEffect, useState } from "react";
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
  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/api/load");
        if (!response.ok) {
          throw new Error(`Load failed: ${response.status}`);
        }

        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("Failed to load initial data", error);
      }
    };

    load();
  }, []);

  if (!data) {
    return <div>Loading editor data…</div>;
  }

  return (
    <Puck
      config={config}
      data={data}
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