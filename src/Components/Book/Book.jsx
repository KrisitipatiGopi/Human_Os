import React from 'react'
import "./Book.css"


const Book = () => {
  return (
    <div className="learn-wrapper">
      <div className="learn-card">

        <h1 className="learn-title">Memory Techniques</h1>

        {/* Technique 1 */}
        <section className="learn-section">
          <h2>1️⃣ Association Technique (Story Linking)</h2>
          <p>
            This technique helps you remember lists by connecting items
            through imagination.
          </p>

          <h3>Steps:</h3>
          <ul>
            <li>Take the first two items and create a funny or strange story.</li>
            <li>Add the third item by extending the same story.</li>
            <li>Continue until all items are connected in one flowing story.</li>
          </ul>

          <div className="learn-highlight">
            <strong>Example:</strong>
            <p>
              Imagine your mother gives you a list: <b>bag, pencil, eraser</b>.
              The bag opens by itself, a pencil jumps out and starts writing,
              and suddenly the eraser follows it to erase mistakes.
            </p>
            <p>
              Because the images are connected, your brain remembers them easily.
            </p>
          </div>
        </section>

        {/* Technique 2 */}
        <section className="learn-section">
          <h2>2️⃣ Remembering Books with Page Numbers</h2>
          <p>
            This method helps you remember page numbers along with concepts.
          </p>

          <h3>Steps:</h3>
          <ul>
            <li>Create a fixed list of people you remember easily.</li>
            <li>Match the number of people to the number of pages.</li>
            <li>
              For each page, connect:
              <ul>
                <li>The page number</li>
                <li>The main idea</li>
                <li>One person from your list</li>
              </ul>
            </li>
            <li>Create a strong, exaggerated mental image.</li>
            <li>Practice daily with only 5 pages.</li>
          </ul>

          <div className="learn-highlight">
            This technique works because the brain remembers images,
            people, and stories better than plain numbers.
          </div>
        </section>

      </div>
    </div>
  )
}

export default Book