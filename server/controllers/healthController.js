export const health = (_, res) => {
  res.status(200).json({ status: 'success', message: 'Healthy' });
};
