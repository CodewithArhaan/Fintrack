import errorEntry from "next/dist/server/typescript/rules/error";

export async function typeFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get("content-type") ?? "";
    const isJson = contentType.includes("application/json");

    let parsed: unknown = null;
    if (isJson) {
      try {
        parsed = await res.json();
      } catch (parseError) {
        if (res.ok) {
          throw new Error("Invalid json response from api");
        }
       
      }
    }

    if (!res.ok) {
      const apiMessage =
        isJson && parsed && typeof parsed === "object" && "message" in parsed
          ? (parsed as Record<string, unknown>).message
          : res.statusText;

          const finalMessage= typeof apiMessage==="string"? apiMessage : res.statusText

          throw new Error(`${res.status} ${finalMessage}`)
    }

    if (!isJson) {
        throw new Error("Unexpected json response from api")
    }

    return parsed as T;
  } catch (err) {
    const errorMessage=err instanceof Error ? err.message: String(err)

    throw new Error(errorMessage)
  }
}
