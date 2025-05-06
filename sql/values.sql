-- INSERT INTO HealthFacility (ID, FacilityNumber, FacilityName, Latitude, Longitude, CommonName, Region, District, Council, Ward, Village, Street, PhysicalAddress, FacilityType, FacilityTypeCategory, OperatingStatus, Ownership, DateOpened, OfficialPhoneNumber, MTUHA, CTC_ID, msd_id, PostalAddress, OfficialEmail, Website) VALUES 
-- (15077, '121333-9', 'A TO Z', 123.123, 456.456, 'A TO Z STAFF DISPENDSARY', 'Arusha Region', 'Arusha District', 'Arusha CC', 'Olmoti', NULL, NULL, NULL, 'Dispensary', NULL, 'Operating', 'Company/Business Name Private A TO Z TEXTILE MILLS LIMITED', '2022-06-16', '784755558', NULL, NULL, NULL, 'P.O.BOX 945', 'atozmgt@gmail.com', 'www.azpfl.com');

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

-- INSERT INTO PatientModule (ID, moduleType, question1Response, question2Response, question3Response, question4Response, question5Response, question6Response, question7Response, question8Response, question9Response, question10Response, question11Response, question12Response, question13Response, question14Response, question15Response, question16Response, question17Response, question18Response, question19Response, question20Response, question21Response, question22Response) VALUES
-- (1, 'Patient Survey', 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);

INSERT INTO WebSurveyModule (ID, moduleType, question1Response, question2Response, question3Response) VALUES
(1, 'Online Feedback', 1, 1, 1);

INSERT INTO Survey (ID, Name, memo, uploadedBy, moderatedBy, uploadDate, moderatedDate, moderationStatus, moderationComment, moduleType, q_lang, q_faccode, q_age, auditID, patientID, webID) VALUES
(1, 'Guy', 'General Feedback Survey', 1, 2, '2025-03-06', '2025-03-07', 'Approved', 'Looks good', 'Web', 1, 0, 0, 1, 1, 1);
