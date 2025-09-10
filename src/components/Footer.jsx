const Footer = () => {
  return (
    <div className="mt-32 py-4 flex md:flex-row flex-col md:gap-0 gap-6 justify-between items-center">
        <h1 className="text-2xl font-bold">Portofolio | Hendro</h1>
        <div className="flex gap-7">
            <a href="#beranda">Beranda</a>
            <a href="#tentang">Tentang</a>
            <a href="#project">Project</a>
        </div>
        <div className="flex items-center gap-3">
            <a href="#">
                <i className="ri-github-fill ri-2x"></i>
            </a>
            <a href="#">
                <i className="ri-instagram-fill ri-2x"></i>
            </a>
            <a href="#">
                <i className="ri-whatsapp-fill ri-2x"></i>
            </a>
        </div>
    </div>
  )
}

export default Footer