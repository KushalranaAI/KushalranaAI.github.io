import { motion, useReducedMotion } from "motion/react";
import { mediumUrl, posts, videos, youtubeUrl } from "../data/writing";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

/** Videos and posts: where the thinking behind the work is explained out loud. */
export function Sharing() {
  const reduce = useReducedMotion();
  return (
    <section className="section" id="writing" aria-labelledby="writing-title">
      <div className="container">
        <header className="section-head">
          <Reveal>
            <p className="eyebrow">05 · Writing &amp; video</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="writing-title">
              I explain what I learn, <em className="serif">out loud.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-lead">
              Videos and posts on AI engineering, system design and backend fundamentals, explained from first principles so
              anyone can follow.
            </p>
          </Reveal>
        </header>

        <div className="flagship-head">
          <h3 className="subhead">On YouTube</h3>
          <a className="project-link" href={youtubeUrl} target="_blank" rel="noopener">
            <Icon name="youtube" /> All videos
          </a>
        </div>
        <ul className="video-grid">
          {videos.map((v, i) => (
            <motion.li
              key={v.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <a className="video-card" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener">
                <span className="video-thumb">
                  <img src={`/assets/img/videos/${v.id}.webp`} width={640} height={360} loading="lazy" alt="" />
                  <span className="video-play" aria-hidden="true">
                    <Icon name="play" />
                  </span>
                </span>
                <span className="video-body">
                  <span className="post-date">
                    {v.date} · {v.topic}
                  </span>
                  <span className="post-title">{v.title}</span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="flagship-head writing-head">
          <h3 className="subhead">On Medium</h3>
          <a className="project-link" href={mediumUrl} target="_blank" rel="noopener">
            <Icon name="external" /> All posts
          </a>
        </div>
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.href}>
              <a href={post.href} target="_blank" rel="noopener">
                <span className="post-date">{post.date}</span>
                <span className="post-title">{post.title}</span>
                <span className="post-topic">{post.topic}</span>
                <Icon name="arrow-up-right" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
