import React, { useEffect, useState } from "react";
import { Container, PostCard } from "../components";
import service from "../appwrite/config";
import { useDispatch } from "react-redux";
import { addPost } from "../store/authSlice";
import { useSelector } from "react-redux";

function Home() {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.auth.posts || []);

  useEffect(() => {
    service.getPosts([]).then((posts) => {
      if (posts) {
        dispatch(addPost(posts.documents));
      }
    });
  }, [dispatch]);

  if (!posts || posts.length === 0) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <div className="flex flex-wrap">
            <div className="p-2 w-full">
              <h1 className="text-2xl font-bold hover:text-gray-500">
                Login to read posts
              </h1>
            </div>
          </div>
        </Container>
      </div>
    );
  }
  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap gap-4">
          {posts.map((post) => {
            return (
              <div key={post.$id}>
                <PostCard
                  className="p-4 w-1/4 mb-4"
                  id={post.$id}
                  title={post.title}
                  featuredImage={post.featuredImage}
                />
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}

export default Home;
