export default async function protectedFetch(
  url,
  navigate,
  options,
  navigateTo,
) {
  let redirectLoc = "/";
  if (navigateTo) {
    redirectLoc = navigateTo;
  }
  const serverUrl = "http://localhost:5050";
  if (options) {
    options.credentials = "include";
  } else {
    options = {
      credentials: "include",
    };
  }
  let response = await fetch(serverUrl + url, options);
  response = await response.json();

  if (response.failedAuthentication) {
    navigate(redirectLoc);
  } else if (response.authenticationError) {
    console.error(response.authenticationError.message);
    navigate(redirectLoc);
  } else {
    return response;
  }
}

/* 
example usage:  const response = await protectedFetch(`/${user.username}/update`, navigate, {
                      method: "PATCH",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify(user),
                    },
                    "/dashboard"
                  );

paramater: 
url - same as fetch but only needs string after '/'
navigate- useNavigate() hook
(optional) options- same as fetch
(optional) navigateTo- path to redirect user to if authentication fails 
return:
promise<res>

*/
