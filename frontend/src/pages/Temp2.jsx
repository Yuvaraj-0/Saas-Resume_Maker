import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';

const Temp2 = () => {
  const [name, setName] = useState('Your Name');

  const [leftSections, setLeftSections] = useState([
    {
      id: 1,
      heading: 'Contact Info',
      content: '',
      showHrAfterHeading: false,
      showHrAfterContent: false,
    },
  ]);
  
  const [rightSections, setRightSections] = useState([
    {
      id: 101,
      heading: 'Experience',
      content: '',
      showHrAfterHeading: false,
      showHrAfterContent: false,
    },
  ]);
  
  const updateLeftField = (index, key, value) => {
    const updated = [...leftSections];
    updated[index][key] = value;
    setLeftSections(updated);
  };
  
  const updateRightField = (index, key, value) => {
    const updated = [...rightSections];
    updated[index][key] = value;
    setRightSections(updated);
  };
  
  const addLeftSection = () => {
    setLeftSections([
      ...leftSections,
      {
        id: Date.now(),
        heading: 'New Left Section',
        content: '',
        showHrAfterHeading: false,
        showHrAfterContent: false,
      },
    ]);
  };
  
  const addRightSection = () => {
    setRightSections([
      ...rightSections,
      {
        id: Date.now(),
        heading: 'New Right Section',
        content: '',
        showHrAfterHeading: false,
        showHrAfterContent: false,
      },
    ]);
  };
  
  const removeLeft = (idToRemove) => {
    setLeftSections(leftSections.filter((s) => s.id !== idToRemove));
  };
  
  const removeRight = (idToRemove) => {
    setRightSections(rightSections.filter((s) => s.id !== idToRemove));
  };
  

  const previewRef = useRef();

  useEffect(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setName(parsed.name || 'Your Name');
    //   setSections(parsed.sections || []);
    }
  }, []);

//   useEffect(() => {
//     localStorage.setItem('resumeData', JSON.stringify({ name, sections }));
//   }, [name, sections]);

  const handleDownload = async () => {
    const canvas = await html2canvas(previewRef.current, {
      scale: 3,
      useCORS: true,
    });
    const imgData = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = imgData;
    link.download = 'resume-preview.png';
    link.click();
  };



  return (
    <div className="flex gap-8 p-6 max-w-[1700px] mx-auto">
        <div className='w-1/2 h-screen overflow-y-auto'>
      {/* LEFT COLUMN INPUTS */}
      <label className="w-20 font-medium">Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="flex-1 border rounded px-3 py-2"
        />
      <div className=" pr-4">
        <h2 className="text-lg font-bold mb-2">Left Column Sections</h2>
        {leftSections.map((section, index) => (
          <div key={section.id} className="mb-4 p-4 bg-gray-50 rounded shadow">
            <input
              type="text"
              value={section.heading}
              onChange={(e) => updateLeftField(index, 'heading', e.target.value)}
              placeholder="Heading"
              className="w-full border px-3 py-2 rounded mb-2"
            />
            <textarea
              rows={3}
              value={section.content}
              onChange={(e) => updateLeftField(index, 'content', e.target.value)}
              placeholder="Content"
              className="w-full border px-3 py-2 rounded"
            />
            <label className="block text-sm mt-2">
              <input
                type="checkbox"
                checked={section.showHrAfterHeading}
                onChange={(e) =>
                  updateLeftField(index, 'showHrAfterHeading', e.target.checked)
                }
                className="mr-2"
              />
              Line after heading
            </label>
            <label className="block text-sm">
              <input
                type="checkbox"
                checked={section.showHrAfterContent}
                onChange={(e) =>
                  updateLeftField(index, 'showHrAfterContent', e.target.checked)
                }
                className="mr-2"
              />
              Line after content
            </label>
            <button
              onClick={() => removeLeft(section.id)}
              className="text-red-600 text-sm mt-2"
            >
              Remove Section
            </button>
          </div>
        ))}
        <button
          onClick={addLeftSection}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Left Section
        </button>
      </div>
  
      {/* RIGHT COLUMN INPUTS */}
      <div className=" px-4">
        <h2 className="text-lg font-bold mb-2">Right Column Sections</h2>
        {rightSections.map((section, index) => (
          <div key={section.id} className="mb-4 p-4 bg-gray-50 rounded shadow">
            <input
              type="text"
              value={section.heading}
              onChange={(e) => updateRightField(index, 'heading', e.target.value)}
              placeholder="Heading"
              className="w-full border px-3 py-2 rounded mb-2"
            />
            <textarea
              rows={3}
              value={section.content}
              onChange={(e) => updateRightField(index, 'content', e.target.value)}
              placeholder="Content"
              className="w-full border px-3 py-2 rounded"
            />
            <label className="block text-sm mt-2">
              <input
                type="checkbox"
                checked={section.showHrAfterHeading}
                onChange={(e) =>
                  updateRightField(index, 'showHrAfterHeading', e.target.checked)
                }
                className="mr-2"
              />
              Line after heading
            </label>
            <label className="block text-sm">
              <input
                type="checkbox"
                checked={section.showHrAfterContent}
                onChange={(e) =>
                  updateRightField(index, 'showHrAfterContent', e.target.checked)
                }
                className="mr-2"
              />
              Line after content
            </label>
            <button
              onClick={() => removeRight(section.id)}
              className="text-red-600 text-sm mt-2"
            >
              Remove Section
            </button>
          </div>
        ))}
        <button
          onClick={addRightSection}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Right Section
        </button>
      </div>
      </div>
      <div className="border-l border-gray-400 h-auto"></div>
      {/* PREVIEW */}
      <div className="w-1/2 bg-white p-4 rounded shadow">
        <button
          onClick={handleDownload}
          className="mb-4 px-4 py-2 bg-green-500 text-white rounded"
        >
          Download Resume as Image
        </button>
  
        <div ref={previewRef} className='bg-gray-100 p-10'>
          {/* Header */}
          <div className="w-full h-28 flex items-center gap-4 p-4 border-b">
            <h1 className="text-5xl font-bold text-blue-500">{name}</h1>
          </div>
          
  
          {/* Two-column section layout */}
          <div className="flex ">
            {/* Left Preview Column */}
            <div className="w-[40%]  pr-4">
              {leftSections.map(({ id, heading, content, showHrAfterHeading, showHrAfterContent }) => (
                <div key={id} className="mb-4">
                  <h3 className="text-lg font-bold">{heading}</h3>
                  {showHrAfterHeading && <hr className="my-1 border-gray-400" />}
                  <p className="whitespace-pre-line">{content}</p>
                  {showHrAfterContent && <hr className="my-1 border-gray-300" />}
                </div>
              ))}
            </div>
            <div className="border-l border-gray-400 h-auto"></div>
            {/* Right Preview Column */}
            <div className="w-[60%] ml-2 ">
              {rightSections.map(({ id, heading, content, showHrAfterHeading, showHrAfterContent }) => (
                <div key={id} className="mb-4">
                  <h3 className="text-xl text-blue-600">{heading}</h3>
                  {showHrAfterHeading && <hr className="my-2 border-blue-300" />}
                  <p className="whitespace-pre-line">{content}</p>
                  {showHrAfterContent && <hr className="my-2 border-gray-300" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  
};

export default Temp2;
