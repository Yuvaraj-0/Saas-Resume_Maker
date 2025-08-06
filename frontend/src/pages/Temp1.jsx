import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';

const Temp1 = () => {
  const [name, setName] = useState('Your Name');
  const [photo, setPhoto] = useState(null);
  const [sections, setSections] = useState([
    {
      id: 1,
      heading: 'Summary',
      content: '',
      showHrAfterHeading: false,
      showHrAfterContent: false,
    },
    {
      id: 2,
      heading: 'Skills',
      content: '',
      showHrAfterHeading: false,
      showHrAfterContent: false,
    },
    {
      id: 3,
      heading: 'Experience',
      content: '',
      showHrAfterHeading: false,
      showHrAfterContent: false,
    },
    {
      id: 4,
      heading: 'Education',
      content: '',
      showHrAfterHeading: false,
      showHrAfterContent: false,
    },
  ]);

  const previewRef = useRef();

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      const parsed = JSON.parse(saved);
      setName(parsed.name || 'Your Name');
      setPhoto(parsed.photo || null);
      setSections(parsed.sections || []);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(
      'resumeData',
      JSON.stringify({ name, photo, sections })
    );
  }, [name, photo, sections]);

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

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSectionField = (index, key, value) => {
    const newSections = [...sections];
    newSections[index][key] = value;
    setSections(newSections);
  };

  return (
    <div className="flex gap-8 p-6 max-w-[1700px] mx-auto">
      {/* Left - Form */}
      <div className="w-1/2 h-screen overflow-y-auto">
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Enter Your Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />

        <label className="block mt-4 mb-2 text-sm font-medium text-gray-700">
          Upload Photo
        </label>
        <input type="file" accept="image/*" onChange={handlePhotoUpload} />

        {sections.map((section, index) => (
          <div key={section.id} className="space-y-1 mt-4">
            <input
              type="text"
              value={section.heading}
              onChange={(e) =>
                updateSectionField(index, 'heading', e.target.value)
              }
              className="w-full border px-3 py-2 rounded font-semibold"
              placeholder="Section Heading"
            />
            <textarea
              rows={3}
              value={section.content}
              onChange={(e) =>
                updateSectionField(index, 'content', e.target.value)
              }
              className="w-full border px-3 py-2 rounded"
              placeholder={`Enter ${section.heading} content`}
            />

            {/* Toggle hr after heading */}
            <label className="block text-sm text-gray-600">
              <input
                type="checkbox"
                checked={section.showHrAfterHeading}
                onChange={(e) =>
                  updateSectionField(
                    index,
                    'showHrAfterHeading',
                    e.target.checked
                  )
                }
                className="mr-2"
              />
              Add Line After Heading
            </label>

            {/* Toggle hr after content */}
            <label className="block text-sm text-gray-600">
              <input
                type="checkbox"
                checked={section.showHrAfterContent}
                onChange={(e) =>
                  updateSectionField(
                    index,
                    'showHrAfterContent',
                    e.target.checked
                  )
                }
                className="mr-2"
              />
              Add Line After Content
            </label>

            <button
              type="button"
              onClick={() =>
                setSections(sections.filter((s) => s.id !== section.id))
              }
              className="text-red-500 text-sm"
            >
              Remove Section
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setSections([
              ...sections,
              {
                id: Date.now(),
                heading: 'New Section',
                content: '',
                showHrAfterHeading: false,
                showHrAfterContent: false,
              },
            ])
          }
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add New Section
        </button>
      </div>

      {/* Right - Preview */}
      <div className="w-1/2 bg-white p-4 rounded shadow">
        <button
          onClick={handleDownload}
          className="mb-4 px-4 py-2 bg-green-500 text-white rounded"
        >
          Download Resume as Image
        </button>

        <div ref={previewRef}  className='p-10'>
          <div className="w-full h-48 flex items-center gap-4 p-4 border-b bg-gray-100">
            <img
              src={photo || 'https://via.placeholder.com/150'}
              alt="Profile"
              className="w-36 h-36 rounded-full object-cover bg-slate-50"
            />
            <h1 className="text-5xl font-bold text-blue-500">{name}</h1>
          </div>

          {sections.map(
            ({ id, heading, content, showHrAfterHeading, showHrAfterContent }) =>
              content.trim() ? (
                <section key={id} className="mt-6 p-5">
                  <h3 className="text-xl text-blue-600">{heading}</h3>
                  {showHrAfterHeading && <hr className="my-2 border-blue-300"  />}
                  <p className="whitespace-pre-line">{content}</p>
                  {showHrAfterContent && <hr className="my-2 border-gray-300" />}
                </section>
              ) : null
          )}
        </div>
      </div>
    </div>
  );
};

export default Temp1;




// import React, { useRef, useState, useEffect } from 'react';
// import html2canvas from 'html2canvas';

// const Temp1 = () => {
//   const [name, setName] = useState('Your Name');
//   const [photo, setPhoto] = useState(null);
//   const [sections, setSections] = useState([
//     { id: 1, heading: 'Summary', content: '' },
//     { id: 2, heading: 'Skills', content: '' },
//     { id: 3, heading: 'Experience', content: '' },
//     { id: 4, heading: 'Education', content: '' },
//   ]);

//   const previewRef = useRef();

//   // Load data from localStorage on first render
//   useEffect(() => {
//     const saved = localStorage.getItem('resumeData');
//     if (saved) {
//       const parsed = JSON.parse(saved);
//       setName(parsed.name || 'Your Name');
//       setPhoto(parsed.photo || null);
//       setSections(parsed.sections || []);
//     }
//   }, []);

//   // Save to localStorage on change
//   useEffect(() => {
//     localStorage.setItem(
//       'resumeData',
//       JSON.stringify({ name, photo, sections })
//     );
//   }, [name, photo, sections]);

//   const handleDownload = async () => {
//     const canvas = await html2canvas(previewRef.current, {
//       scale: 3,
//       useCORS: true,
//     });

//     const imgData = canvas.toDataURL('image/png');
//     const link = document.createElement('a');
//     link.href = imgData;
//     link.download = 'resume-preview.png';
//     link.click();
//   };

//   const handlePhotoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPhoto(reader.result); // store as base64
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   return (
//     <div className="flex gap-8 p-6 max-w-[1700px] mx-auto">
//       {/* Left Side - Inputs */}
//       <div className="w-1/2">
//         <label className="block mb-2 text-sm font-medium text-gray-700">
//           Enter Your Name
//         </label>
//         <input
//           type="text"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="w-full p-2 border border-gray-300 rounded"
//         />

//         <label className="block mt-4 mb-2 text-sm font-medium text-gray-700">
//           Upload Photo
//         </label>
//         <input type="file" accept="image/*" onChange={handlePhotoUpload} />

//         {sections.map((section, index) => (
//           <div key={section.id} className="space-y-1 mt-4">
//             <input
//               type="text"
//               value={section.heading}
//               onChange={(e) => {
//                 const newSections = [...sections];
//                 newSections[index].heading = e.target.value;
//                 setSections(newSections);
//               }}
//               className="w-full border px-3 py-2 rounded font-semibold"
//               placeholder="Section Heading"
//             />
//             <textarea
//               rows={3}
//               value={section.content}
//               onChange={(e) => {
//                 const newSections = [...sections];
//                 newSections[index].content = e.target.value;
//                 setSections(newSections);
//               }}
//               className="w-full border px-3 py-2 rounded"
//               placeholder={`Enter ${section.heading} content`}
//             />
//             <button
//               type="button"
//               onClick={() =>
//                 setSections(sections.filter((s) => s.id !== section.id))
//               }
//               className="text-red-500 text-sm"
//             >
//               Remove Section
//             </button>
//           </div>
//         ))}

//         <button
//           type="button"
//           onClick={() =>
//             setSections([
//               ...sections,
//               { id: Date.now(), heading: 'New Section', content: '' },
//             ])
//           }
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
//         >
//           Add New Section
//         </button>
//       </div>

//       {/* Right Side - Preview + Download */}
//       <div className="w-1/2 bg-white p-4 rounded shadow">
//         <button
//           onClick={handleDownload}
//           className="mb-4 px-4 py-2 bg-green-500 text-white rounded"
//         >
//           Download Resume as Image
//         </button>

//         {/* Preview Section */}
//         <div ref={previewRef}>
//           <div className="w-full h-48 flex items-center gap-4 p-4 border-b bg-gray-100">
//             <img
//               src={photo || 'https://via.placeholder.com/150'}
//               alt="Profile"
//               className="w-36 h-36 rounded-full object-cover bg-slate-50"
//             />
//             <div>
//               <h1 className="text-5xl font-bold text-blue-500">{name}</h1>
//             </div>
//           </div>

//           {sections.map(({ id, heading, content }) =>
//             content.trim() ? (
//               <section key={id} className="mt-6">
//                 <h3 className="text-xl text-blue-600 border-b pb-1 mb-2">
//                   {heading}
//                 </h3>
//                 <p className="whitespace-pre-line">{content}</p>
//               </section>
//             ) : null
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Temp1;

