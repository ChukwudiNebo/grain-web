import React from 'react';

const Errorpage = () => {;

  return (
    <div>
      <main className='h-screen grid place-content-center empty-b w-full empty-bg'>
        <section className='flex flex-col justify-center gap-6 text-center h-[50vh] w-screen'>
          <h1 className='lg:text-[60px] font-semibold'>Page not found</h1>
          <p className='mx-auto text-primary-200 md:w-[30%] w-[80%]'>
            Sorry, the page you are looking for doesn&apos;t exist or has been
            moved. Here are some helpful links.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Errorpage;
