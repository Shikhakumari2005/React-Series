
import React, { Component } from "react";
import NewsItems from "./NewsItems";
import Spinner from "./Spinner";
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";

export default class News extends Component {


  static defaultProps={
    country:"in",
    pageSize:8,
    category:"general",

  }
   
  propsTypes={
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  }



  capitalizeFirstLetter=(string)=>{
    return string.charAt(0).toUppCase() +string.slice(1)
  }
  // Keep your existing news array here
  constructor(props) {
    super(props);

    this.state = {
      articles: [],
      loading: false,
      page:1,
      totalResults:0,
    };
    document.title=`${this.capitalizerFirstLetter(this.props.category)}-NewsApp`;
  }

  async updateNews(){
    let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=227268948d704452ac2de8dcb3b38275&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    this.setState({loading:true})
    let data=await fetch(url);
    let parseData=await data.json();
    console.log(parseData);
    console.log(url);
    this.setState({articles:parseData.articles
    ,totalResults:parseData.totalResults,loading:false,
    })
  }

  async componentDidMount(){
    // console.log("inside the CDM");
    // let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=227268948d704452ac2de8dcb3b38275&page=1&pageSize=${this.props.pageSize}`;
    // this.setState({loading:true})
    // let data=await fetch(url);
    // let parseData=await data.json();
    // console.log(parseData);
    // console.log(url);
    // this.setState({articles:parseData.articles
    // ,totalResults:parseData.totalResults,loading:false,
    // })
    this.updateNews();

  }

  handlePreviousClick=async()=>{
    console.log("Previos");

    // if (this.state.page-1<Math.ceil(this.state.totalResults/this.props.page)){

   

      // let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=227268948d704452ac2de8dcb3b38275&page=${this.state.page-1} &pageSize=${this.props.pageSize}`;
      // this.setState({loading:true})
      // let data=await fetch(url);
      // let parseData=await data.json();
      // console.log(parseData);
      // this.setState({articles:parseData.articles})
  
  
      // this.setState({
      //   page:this.state.page-1,loading:false,
      // })
    

      await this.setState({page:this.state.page-1})
      this.updateNews();
  }
  
  handleNextClick=async()=>{
  //   console.log("Next");

  //   if (this.state.page+1>Math.ceil(this.state.totalResults/this.props.page)){

  //   }else{

  //     let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}%category=${this.props.country}&apiKey=227268948d704452ac2de8dcb3b38275&page=${this.state.page+1} &pageSize=${this.props.pageSize}`;
  //     this.setState({loading:true})
  //     let data=await fetch(url);
  //     let parseData= await data.json();
  //     console.log(parseData);
  //     this.setState({articles:parseData.articles})
  
  
  //     this.setState({
  //       page:this.state.page+1,loading:false,
  //     })
  //   }


  await this.setState({page:this.state.page+1})
  this.updateNews();
  }

  render() {
    return (
      <div className="container my-4">
        <h1 className="text-centre">NewsApp - Top Headlines 
        {this.capitalizerFirstLetter(this.props.category)}
        </h1>
        {/* {!this.state.loading &&  <Spinner/>}
        
        
        */}


        <infiniteScroll
          datalength={this.state.articles.length}
          next={this.fetchMoreData}
          HasMore={true}
          loader={<h4>Loading...</h4>}

        >

        <div className="row ">
          {this.state.articles?.map((element) => {
            return (
              <div className="col-md-4" key={element.url}> 
              <NewsItems
                  
                  title={element.title.slice(0,40)}
                  description={element.description?.slice(0,80) || ""}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            );
          })}
        </div>
        </infiniteScroll>

        <div className="container d-flex justify-content-between my-4">
        <button 
        disabled={this.state.page<=1}
        type="button" className="btn-solid theme-primary" onClick={this.handlePreviousClick}>&larr; Previous</button>
        <button
        disabled={this.state.page>= Math.ceil(this.state.totalResults / this.props.page)}
        type="button" className="btn-solid theme-primary" onClick={this.handleNextClick}> Next &rarr;</button>
        </div>

      </div>
    );
  }
}
