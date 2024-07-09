import Report from "../schemas/userReportSchema.js";

// get, shows all reports
export async function reports(req, res) {
  try {
    let result = await Report.find();

    if (result.length === 0) {
      res.send({ _id: null });
      return;
    }
    res.send(result).status(200);
  } catch (err) {
    console.log(err);
    res.status(500).send({ errorMessage: err });
  }
}
