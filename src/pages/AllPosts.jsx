import React, { useState, useEffect } from "react";
import service from "../appwrite/config";
import { PostCard, Container } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { addPost } from "../store/authSlice";

function AllPosts() {
  const posts = useSelector((state) => state.auth.posts || []);
  const dispatch = useDispatch();
  useEffect(() => {
    service.getPosts([]).then((posts) => {
      if (posts) {
        // console.log("posts", JSON.stringify(posts.documents));
        dispatch(addPost(posts.documents));
      }
    });
  }, []);
  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap gap-4">
          {posts.map((post) => (
            <div key={post.$id}>
              {console.log("id: ", post.$id)}
              <PostCard
                className="p-2 w1/3"
                id={post.$id}
                title={post.title}
                featuredImage={post.featuredImage}
              />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
