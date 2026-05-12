import AsciiDoctorFactory from "@asciidoctor/core";
import { useEffect, useState } from "react";
import { AsciiDocBox } from "./AsciiDocBox";
import { Puck, type Config } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

type Components = {
  hero: {
    headline: string;
    lead: string;
  };
};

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

const config: Config<Components> = {
  components: {
    hero: {
      fields: {
        headline: { type: "text" }, // You need to redefine the `title` field if we want to retain it
        lead: {
          type: "custom",

          render: ({
            value,
            onChange,
          }) => {
            return (
              <AsciiDocBox
                value={value ?? ""}
                onChange={onChange}
              />
            );
          },
        },
      },
      defaultProps: {
        headline: "Hello, world",
        lead: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },

      render: ({ headline, lead }) => {
        return (
          <div>
            <h1>{headline}</h1>
            {lead && (
              <div
                dangerouslySetInnerHTML={{
                  __html: renderAsciiDoc(lead),
                }}
              />
            )}
          </div>
        );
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
    return <div>Loading editor data...</div>;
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