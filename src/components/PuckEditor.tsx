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
        headline: { type: "text" }, // You need to redefine the `title` field if we want to retain it
      },
    defaultProps: {
      headline: "Hello, world",
    },

      render: ({ headline }) => {
        return <h1>{headline}</h1>;
      },
    },
  },
  root: {
    fields: {
      title: { type: "text" },
      description: { type: "text" },
    },
    defaultProps: {
      title: "Hello, world",
      description: "Lorem ipsum",
    },
    render: ({ children, title, description }) => {
      return (
        <div>
          {children}
        </div>
      );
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