import { Routes, Route } from 'react-router-dom';

function Article() {
  return (
    <article className="article">
      <Routes>
        <Route path="/" element={
          <>
            <h1>Новости</h1>
            <p>Здесь размещены последние новости.</p>
          </>
        } />

        <Route path="/about" element={
          <h1>Южный федеральный университет</h1>
        } />

        <Route path="/contacts" element={
          <p>Телефон: 8 800 555 35 35</p>
        } />

        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </article>
  );
}

export default Article;
