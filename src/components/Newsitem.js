

export default function Newsitem(props) {
    let { title, discription, imageurl, newsurl, publishedAt, author, source, mode } = props;
    return (
        <div className='my-3 '>
            <div className={`card custom-shadow bg-${mode === 'dark' ? 'dark' : 'light'} text-${mode === 'dark' ? 'light' : 'dark'}`} style={{ height: '450px' }} >
                <div style={{ display: 'flex', position: 'absolute', right: '0' }}>
                    <span className='badge rounded-pill bg-danger'>{source}</span>
                </div>
                <img src={imageurl} className="card-img-top rounded-2" alt="..." style={{
                    height: "180px",
                    width: "100%",
                    objectFit: "cover",
                    borderRadius: "8px"
                }} />
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">{discription}</p>
                    <p className='card-text'><small > By {author} on {new Date(publishedAt).toGMTString()}</small></p>
                    <a href={newsurl} className="btn btn-primary btn-sm">Read More</a>
                </div>
            </div>
        </div>
    )
}
