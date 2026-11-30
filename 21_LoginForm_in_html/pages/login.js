export default function login(){
    return `
          <form action="submit" method="post">
          <input type="text" placeholder="Enter username">
          <input type="password" placeholder="Enter password">
          <button>Login</button>
          </form>

          <a href="/">Home</a>
    `
}