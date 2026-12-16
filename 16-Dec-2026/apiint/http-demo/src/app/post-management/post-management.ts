import { Component, inject, signal } from '@angular/core';
import { PostService, Post } from '../post-service';

@Component({
  imports: [],
  selector: 'app-post-management',
  styleUrl: './post-management.css',
  templateUrl: './post-management.html',
})
export class PostManagement {

  postService = inject(PostService);

  posts = signal<Post[]>([]);

  message = signal('');

  // GET ALL POSTS

  loadPosts() {

    this.postService.getPosts().subscribe({

      next: data => {
        this.posts.set(data);
        this.message.set('posts loaded');
      },

      error: err => {
        console.log(err);
        this.message.set('Unable to load posts');
      }

    });

  }

  //  GET POST BY ID

  getPost(id: number) {

    this.postService.getPostById(id).subscribe({

      next: data => {
        console.log(data);
        this.message.set('Post found: ' + data.title);
      },

      error: err => {
        console.log(err);
        this.message.set('Unable to retrieve post');
      }

    });

  }

  //  CREATE POST

  addPost() {

    let newPost = {
      userId:1000,
      title:"abcd",
      body:"abd fdjk oflsfk"
    };

    this.postService.addPost(newPost).subscribe({

      next: data => {

        console.log('Created:', data);

        this.posts.update(oldPosts => [
          ...oldPosts.filter(u => u.id !== data.id),
          data
        ]);

        this.message.set('Post created successfully');

      },

      error: err => {
      console.log(err);
      this.message.set('Unable to create post');
    }


    });

  }

  // PUT

  updatePost(post: Post) {

    let updatePost = {
      ...post,
    title: 'Updated Post Title',
    body: 'This post has been updated'
    };

    this.postService.updatePost(
      post.id, updatePost
    ).subscribe({

      next: data => {

        console.log('Updated:', data);

        this.posts.update(oldPosts =>
          oldPosts.map(u => u.id === post.id ? data : u)
        );

        this.message.set('User updated successfully');

      },

      error: err => console.log(err)

    });

  }



    // DELETE

  deletePost(id: number) {

    this.postService.deletePost(id).subscribe({

      next: data => {

        console.log('Deleted:', data);

        this.posts.update(oldPosts =>
          oldPosts.filter(u => u.id !== id)
        );

        this.message.set('User deleted successfully');

      },

      error: err => console.log(err)

    });

}
}
