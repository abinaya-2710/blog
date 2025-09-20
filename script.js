// Blog data
const blogs = [
  {
    title: "The Magic of the Internet",
    link: "https://medium.com/@archanasenthil297/the-magic-of-the-internet-56e6d6b253ab"
  },
  {
    title: "Cloud Computing Unlocked",
    link: "https://medium.com/@archanasenthil297/cloud-computing-unlocked-dbbb0b7381ff"
  },
  {
    title: "Behind Every Website: The Hidden World of DNS and Domain Names",
    link: "https://medium.com/@archanasenthil297/behind-every-website-the-hidden-world-of-dns-and-domain-names-716278e01c75"
  },
  {
    title: "Bringing Your Website to Life: Hosting on Firebase in Simple Steps",
    link: "https://medium.com/@archanasenthil297/bringing-your-website-to-life-hosting-on-firebase-in-simple-steps-e3b499baf497"
  },
  {
    title: "One-Click Deployment: The Netlify Magic",
    link: "https://medium.com/@archanasenthil297/one-click-deployment-the-netlify-magic-47a9f5c860f5"
  },
  {
    title: "AWS Treasure Hunt: Discover How to Launch Your First EC2 Instance Like a Pro",
    link: "https://medium.com/@archanasenthil297/aws-treasure-hunt-discover-how-to-launch-your-first-ec2-instance-like-a-pro-f03951d7fc7f"
  },
  {
    title: "The Mystery of the Three Keys: Understanding Private, Public and Elastic IPs",
    link: "https://medium.com/@archanasenthil297/the-mystery-of-the-three-keys-understanding-private-public-and-elastic-ips-eb1cd504bef9"
  },
  {
    title: "The Great Kingdom of EC2: A Tale of Security and Safety",
    link: "https://medium.com/@archanasenthil297/the-great-kingdom-of-ec2-a-tale-of-security-and-safety-a34902245c89"
  }
];

// Select container
const container = document.querySelector('.blog-container');

// Generate cards dynamically
blogs.forEach(blog => {
  const card = document.createElement('div');
  card.classList.add('blog-card');
  
  const title = document.createElement('h2');
  title.textContent = blog.title;
  
  const desc = document.createElement('p');
  desc.textContent = "Click to read full article.";
  
  card.appendChild(title);
  card.appendChild(desc);
  
  // Make card clickable
  card.addEventListener('click', () => {
    window.open(blog.link, '_blank');
  });
  
  container.appendChild(card);
});

