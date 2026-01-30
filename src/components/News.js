import React, { Component } from 'react'
// import PropTypes, { element } from 'prop-types'
import Newsitem from './Newsitem';
import Spinner from './Spinner';
import InfiniteScroll from "react-infinite-scroll-component";
import { useEffect, useState } from 'react';

export default function News(props) {

    const [articles, setArticles] = useState([]);
    const [loading, setloading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const capitalise = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    document.title = `${capitalise(props.category)}-Daily-News`;
    useEffect(() => {
        fetchNews(page);
    }, [])

    // Common function to fetch news
    const fetchNews = async (page) => {
        props.setProgress(10);
        setloading(true);
        const url = `https://newsapi.org/v2/top-headlines?country=us&page=${page}&pageSize=${props.pageSize}&category=${props.category}&apiKey=${props.ApiKey}`
        props.setProgress(50);

        let data = await fetch(url)
        let parsedData = await data.json()
        props.setProgress(70);
        setArticles(articles.concat(parsedData.articles));
        setTotalResults(parsedData.totalResults);
        setPage(page);
        setloading(false);
        props.setProgress(100);
    }

    // nextClick = async () => {
    //     if (this.state.page + 1 <= Math.ceil(this.state.totalResults / this.props.pageSize)) {
    //         this.fetchNews(this.state.page + 1)
    //     }
    // }

    // prevClick = async () => {
    //     if (this.state.page > 1) {
    //         this.fetchNews(this.state.page - 1)
    //     }
    // }

    const handleLoadMoreData = async () => {
        const nextPage = page + 1;
        const url = `https://newsapi.org/v2/top-headlines?country=us&page=${nextPage}&pageSize=${props.pageSize}&category=${props.category}&apiKey=${props.ApiKey}`;
        const data = await fetch(url);
        const parsedData = await data.json();

        setArticles(articles.concat(parsedData.articles));
        setTotalResults(parsedData.totalResults);
        setPage(nextPage);
    }

    // let totalPages = Math.ceil(this.state.articles.length / this.props.pageSize);
    return (
        <>
            <InfiniteScroll
                dataLength={articles.length}
                next={handleLoadMoreData}
                hasMore={articles.length < totalResults}
                loader={<Spinner />}
                endMessage={<h2 className="text-center my-3">✅ You have seen it all!</h2>}
            >
                <div className='container my-3'>
                    <h1 className='text-center'>{`Top HeadLines on ${capitalise(props.category)}`}</h1>
                    {loading && <Spinner />};
                    <div className='row'>
                        {!loading && articles.map((element) => {
                            return (
                                <div className='col-md-4 col-lg-3' key={element.url}>
                                    <Newsitem title={element.title.slice(0, 45)} discription={element.description ? element.description.slice(0, 50) : "ffff"} imageurl={element.urlToImage} newsurl={element.url} publishedAt={element.publishedAt} author={element.author} source={element.source.name} mode={props.mode

                                    } />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </InfiniteScroll>
            {/* <div className='container d-flex flex-row justify-content-between'>
                    <button disabled={this.state.page <= 1} className='btn btn-outline-light bg-dark' onClick={this.prevclick}>Prev</button>
                    <button disabled={this.state.page + 1 === totalPages} className='btn btn-outline-light bg-dark' onClick={this.nextClick}>Next</button>
                </div> */}
        </>
    )
}

