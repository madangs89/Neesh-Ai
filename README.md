# 🤖 Neesh AI – RAG Chatbot

A minimal Retrieval-Augmented Generation (RAG) based chatbot that allows users to upload a document and ask questions based strictly on its content.

---

## 🚀 Features

* 📄 Upload **PDF or Text**
* 💬 Ask questions about the uploaded document
* 🧠 Answers generated using **RAG (Retrieval-Augmented Generation)**
* ❌ Prevents hallucination (strict document-based answers)
* 🔄 Uploading a new document resets previous knowledge
* 📜 Displays **question history**
* 🔍 Shows **source snippets + confidence score**

---

## 🧠 How It Works

1. **Document Upload**

   * User uploads a PDF or enters text
   * Text is extracted and processed

2. **Text Chunking**

   * Document is split into smaller chunks using a text splitter

3. **Embeddings**

   * Each chunk is converted into vector embeddings

4. **Vector Store**

   * Stored in an in-memory vector database

5. **Query Handling**

   * User question is embedded
   * Similar chunks are retrieved

6. **LLM Response**

   * Retrieved context is sent to LLM (Gemini)
   * Model generates answer **only from context**

---

## ⚠️ Important Constraint

The chatbot strictly follows:

> If the answer is not present in the document, it returns:
> **"It is not clearly defined in the document."**

---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS

### Backend

* Node.js
* Express

### AI / RAG

* Gemini API (LLM)
* LangChain
* MemoryVectorStore
* Embeddings

---

## 📂 Project Structure


## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git clone https://github.com/madangs89/Neesh-Ai
```

---

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file:

```
GEMINI_API_KEY=your_api_key_here
```

Run server:

```bash
npm run dev
```

---

### 3. Setup Frontend

```bash
cd client
npm install
npm run dev
```

---

## 💡 Usage

1. Upload a document (PDF or paste text)
2. Ask questions in the chatbot
3. View answers and sources
4. Check question history in sidebar
5. Replace document to reset knowledge


---

## 🧪 Example Questions

### ✅ Valid

* What is the main idea of the document?
* What problem does this paper solve?
* What is self-attention?

### ❌ Invalid

* Who is Elon Musk?
* What is blockchain?

---

## 📌 Key Design Decisions

* Used **MemoryVectorStore** for simplicity and fast setup
* Strict **system prompt** to avoid hallucinations
* JSON response enforcement for structured output
* Minimal UI for clarity and usability

---

## 🔮 Future Improvements

* Add persistent vector database (FAISS / Chroma)
* Support multiple documents
* Highlight exact answer spans
* Add streaming responses
* Improve retrieval scoring


