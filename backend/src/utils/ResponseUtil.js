function successResponse(
  res,
  data = null,
  message = "Success",
  token = null,
  statusCode = 200,
) {
  const response = {
    status: true,
    message,
    data,
  };

  if (token) {
    response.token = token;
  }

  return res.status(statusCode).json(response);
}

function errorResponse(
  res,
  message = "Error",
  statusCode = 500,
  errors = null,
) {
  const response = {
    status: false,
    message,
    errors,
  };

  return res.status(statusCode).json(response);
}
