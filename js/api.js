// External API: MyMemory ( for translating msgs) 

async function translateText(text, targetLang) 
{
  const url = "https://api.mymemory.translated.net/get?q=" +
    encodeURIComponent(text) + "&langpair=en|" + targetLang;

  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);

  const data = await res.json();
  const translated = data.responseData && data.responseData.translatedText;

  if (data.responseStatus !== 200 || !translated || translated.includes("MYMEMORY WARNING")) {
    throw new Error("Translation limit reached or failed");
  }
  return translated;
}