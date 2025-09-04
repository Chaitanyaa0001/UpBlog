import React, { useState } from 'react'

const Form = () => {
  const [blogData, setblogData] = useState({
    title: "",
    content: "",
    author: "",
    image: null as File |null,
  });

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  if (e.target instanceof HTMLInputElement && e.target.type === "file" && e.target.files) {
    setblogData({ ...blogData, image: e.target.files[0] });
  } else {
    setblogData({ ...blogData, [e.target.name]: e.target.value });
  }
};


  const submitHandler = (e:React.FormEvent) =>{
    e.preventDefault();
    console.log(blogData);
    setblogData({
      title: "",
      content: "",
      author: "",
      image: null,
    });
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <form action="" onSubmit={submitHandler}className="bg-[#1f2b45] text-white rounded-2xl shadow-2xl border border-gray-700 p-8 space-y-6">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-4">
           Create a Blog
        </h2>
        <input type="text" name='title' placeholder='Enter Title' onChange={changeHandler} value={blogData.title} className="w-full rounded-lg bg-gray-800/80 border border-gray-700 px-4 py-3  placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] focus:border-transparent transition"/>
        <input type="text" placeholder='Enter Content' onChange={changeHandler}name='content'value={blogData.content}className="w-full rounded-lg bg-gray-800/80 border border-gray-700 px-4 py-3  placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] focus:border-transparent transition"/>
        <div className="w-[100%]">
            <label className="flex items-center justify-center w-full h-14 border-2 border-dashed rounded-lg cursor-pointer bg-gray-800/50 hover:border-[#2B7FFF] hover:bg-gray-700 transition">
              <span className="text-gray-400">Choose a file</span>
              <input type="file"name="image" className="hidden" onChange={changeHandler}/>
            </label>
        </div>
        <div className="flex justify-center">
          <button type='submit' className="w-full md:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-[#2B7FFF] to-[#1A56DB]  text-white font-semibold shadow-lg hover:opacity-90  focus:outline-none focus:ring-2 focus:ring-[#2B7FFF] transition">Submit</button>
        </div>
      </form>
    </div>
  )
}

export default Form
