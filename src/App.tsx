import Header from './components/header';
import Posts from './components/posts';
import Sidebar from './components/sidebar';
import Suggestions from './components/suggestions';

function App() {
  return (
    <>
      <div className='sticky top-0 border-b shadow-sm bg-white z-30'>
        <Header />
      </div>

      <main className='grid grid-cols-1 md:grid-cols-3 mx-auto md:max-w-6xl'>
        <section className='md:col-span-2'>
          <Suggestions />
          <Posts />
        </section>

        <Sidebar />
      </main>
    </>
  );
}

export default App;
