export default async function jsonPost(url, data, debug = false) {
  const soundOk = new Audio("./media/ok.mp3");
  const soundErr = new Audio("./media/error.mp3");

  if (debug) {
    console.log("Отправляем data:", data);

    fetch(url, { method: "HEAD" }).then((r) =>
      console.log("status:", r.status),
    );
  }

  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const text = await resp.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      throw new Error("Не JSON: " + text);
    }

    if (json.status === "ok") {
      soundOk.play();
      if (debug) {
        console.log("получили  json:", json);
      }
    } else {
      soundErr.play();
      console.error("Ошибка при json.status:", json.status);
    }

    return json;
  } catch (e) {
    soundErr.play();
    console.error("Ошибка при отправке:", e);
  }
}
