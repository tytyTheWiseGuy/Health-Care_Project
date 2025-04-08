INSERT INTO HealthFacility (ID, name, location) VALUES
(1, 'General Hospital', '123 Main St'),
(2, 'City Clinic', '456 Elm St');

INSERT INTO adminInfo (adminId, facilityAffiliation, affiliation) VALUES
(1, 1, 'supervisor');

INSERT INTO patientInfo (patientId, medicalHistory, insuranceInfo) VALUES
(1, 'Diabetes, Heart Damage', 'N/a');

INSERT INTO UserAccount (ID, dateCreated, userName, email, region, phoneNumber, auth, dateOfBirth, userType, adminId, patientId) VALUES
(1, '2025-03-07 12:00:00', 'john_doe', 'john@example.com', 'North', '1234567890', 'in', '1990-05-15', 'admin', NULL, 1),
(2, '2025-03-07 12:10:00', 'jane_smith', 'jane@example.com', 'South', '0987654321', 'notIn', '1985-07-20', 'patient', 1, NULL);

INSERT INTO HealthService (ID, name, description) VALUES
(1, 'Cardiology', 'Heart-related treatments'),
(2, 'Orthopedics', 'Bone and muscle care');

INSERT INTO HealthFacilityToHealthService (HealthFacilityID, HealthServiceID) VALUES
(1, 1),
(2, 2);

INSERT INTO Report (ID, timeGenerated, reportType, findings, graphData, generatedBy, healthServiceId) VALUES
(1, '2025-03-07 14:30:14', 'Lab Report', 'Blood Test Results', 'data', 1, 1),
(2, '2025-03-07 15:22:30', 'X-Ray', 'Fracture detected', 'data', 2, 2);

INSERT INTO ReportToHealthFacility (reportId, healthFacilityId) VALUES
(1, 1),
(2, 2);

INSERT INTO AuditModule (ID, moduleType, question1Response, question2Response, question3Response) VALUES
(1, 'Compliance Check', 0, 1, 1);

INSERT INTO PatientModule (ID, moduleType, question1Response, question2Response, question3Response) VALUES
(1, 'Patient Survey', 1, 0, 0);

INSERT INTO WebSurveyModule (ID, moduleType, question1Response, question2Response, question3Response) VALUES
(1, 'Online Feedback', 1, 1, 1);

INSERT INTO Survey (ID, Name, memo, uploadedBy, moderatedBy, uploadDate, moderatedDate, moderationStatus, moderationComment, moduleType, question1Response, question2Response, question3Response, auditID, patientID, webID) VALUES
(1, 'Guy', 'General Feedback Survey', 1, 2, '2025-03-06', '2025-03-07', 'Approved', 'Looks good', 'Web', 1, 0, 0, 1, 1, 1);
