import logo from "../images/logo.svg";
import document from "../images/icon-document.svg";
import folder from "../images/icon-folder.svg";
import upload from "../images/icon-upload.svg";

const TopContainer = () => {
  return (
    <article className='bg-blue-850 w-xs p-10 rounded-l-xl rounded-br-xl rounded-tr-[100px] flex flex-col gap-8 min-w-87.5'>
      <div className=''>
        <img src={logo} alt='logo' />
      </div>
      <div className='flex gap-4'>
        <div className='w-12 h-12 bg-blue-900 rounded-lg grid place-items-center'>
          <img src={document} alt='icon document' />
        </div>
        <div className='w-12 h-12 bg-blue-900 rounded-lg grid place-items-center'>
          <img src={folder} alt='icon folder' />
        </div>
        <div className='w-12 h-12 bg-blue-900 rounded-lg grid place-items-center'>
          <img src={upload} alt='icon upload' />
        </div>
      </div>
    </article>
  );
};
export default TopContainer;
