export default async function handler(req, res) {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" });
    }
  
    const { fullName, title, educationDate } = req.body;
  
    const cleanText = (value, max = 60) => {
      if (typeof value !== "string") return "";
      return value
        .trim()
        .replace(/[\n\r\t]/g, " ")
        .replace(/\s+/g, " ")
        .replace(/[<>]/g, "")
        .slice(0, max);
    };
  
    const cleanedData = {
      fullName: cleanText(fullName, 60),
      title: cleanText(title, 60),
      educationDate: cleanText(educationDate, 10),
    };
  
    const dateRegex = /^\d{2}\.\d{2}\.\d{4}$/;
  
    if (
      !cleanedData.fullName ||
      !cleanedData.title ||
      !dateRegex.test(cleanedData.educationDate)
    ) {
      return res.status(400).json({
        error: "Geçersiz veya eksik bilgi.",
      });
    }
  
    const sessionId = crypto.randomUUID();
  
    return res.status(200).json({
      sessionId,
      userInfo: cleanedData,
    });
  }