import styles from "./Post.module.css";
import { useState } from "react";

function Post({name, content=' ' , onClick})
    {
        const[postContent, setPostContent]=useState(content);
        const handleInputChange = (event) => {
            setPostContent(event.target.value);
        };
        return (
            <div className={styles.container}>
                <p className={styles.name}>{name}</p>
                <p className={styles.content}>{postContent}</p>
                <input
                   className={styles.input}
                    type="text"
                    onChange={handleInputChange}
                    placeholder="Edit pst content">
                    
                </input>

            </div>
        );
      
    }

    export default Post;